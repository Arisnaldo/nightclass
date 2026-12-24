import Stripe from "npm:stripe@20.4.1";
import { createClient } from "npm:@supabase/supabase-js@2.121.0";
import { cleanScores, isPaid, plans } from "./rules.ts";

const env = (k: string) => Deno.env.get(k) || "";
const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
  auth: { persistSession: false, autoRefreshToken: false },
});
const allowed = [
  "http://127.0.0.1:4173",
];
const secret = env("STRIPE_TEST_KEY");
const stripe = /^(sk|rk)_test_/.test(secret)
  ? new Stripe(secret, {
    httpClient: Stripe.createFetchHttpClient(),
    maxNetworkRetries: 1,
    timeout: 6500,
  })
  : null;

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") || "";
  const headers = {
    "Access-Control-Allow-Origin": allowed.includes(origin)
      ? origin
      : allowed[0],
    "Access-Control-Allow-Headers": "authorization, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  const reply = (body: unknown, status = 200) =>
    Response.json(body, { status, headers });
  if (origin && !allowed.includes(origin)) {
    return reply({ error: "origin" }, 403);
  }
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }
  if (req.method !== "POST") return reply({ error: "method" }, 405);
  const token = req.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return reply({ error: "auth" }, 401);
  try {
    const { data: { user }, error } = await db.auth.getUser(token);
    if (error || !user?.email_confirmed_at || !user.email) {
      return reply({ error: "auth" }, 401);
    }
    const uid = user.id;
    const raw = await req.text();
    if (raw.length > 5000) return reply({ error: "size" }, 413);
    const input = JSON.parse(raw);
    if (!["status", "sync", "checkout", "portal"].includes(input?.action)) {
      return reply({ error: "action" }, 400);
    }
    const { data: account } = await db.from("nc_accounts").select(
      "customer_id,checkout_until,checkout_plan",
    ).eq("user_id", uid).maybeSingle().throwOnError();
    let customer = account?.customer_id;
    if (!stripe) return reply({ error: "billing_setup" }, 503);
    // Reconsultar a Stripe evita confiar na URL de retorno ou em um marcador do navegador.
    const subs = customer
      ? (await stripe.subscriptions.list({
        customer,
        status: "all",
        limit: 100,
      })).data
      : [];
    const paid = subs.find((s) => isPaid(s));
    const pending = subs.some((s) =>
      !["canceled", "incomplete_expired"].includes(s.status)
    );
    const back = allowed[0] + "/premium.html";
    if (input.action === "status") {
      return reply({
        active: !!paid,
        customer: !!customer,
        pending,
        expires: paid?.items.data[0].current_period_end,
        cancel: !!paid?.cancel_at_period_end,
      });
    }
    if (input.action === "sync") {
      if (!paid) return reply({ error: "subscription" }, 403);
      const scores = cleanScores(input.scores);
      if (!scores) return reply({ error: "scores" }, 400);
      const { data } = await db.rpc("nc_sync", { p_uid: uid, p_scores: scores })
        .throwOnError();
      return reply({ scores: data });
    }
    if (input.action === "portal") {
      if (!customer) return reply({ error: "customer" }, 409);
      const portal = await stripe.billingPortal.sessions.create({
        customer,
        configuration: "bpc_1UqJaN0iFmgwbCl9mXWuVcFO",
        return_url: back,
      });
      return reply({ url: portal.url });
    }
    if (pending) return reply({ error: "existing" }, 409);
    if (input.plan !== "month" && input.plan !== "year") {
      return reply({ error: "plan" }, 400);
    }
    const plan = input.plan as keyof typeof plans;
    const offer = plans[plan];
    const price = await stripe.prices.retrieve(offer.id);
    if (
      price.livemode || !price.active || price.currency !== "brl" ||
      price.unit_amount !== offer.cents || price.recurring?.interval !== plan
    ) {
      return reply({ error: "price" }, 409);
    }
    if (!customer) {
      const created = await stripe.customers.create({
        email: user.email,
        metadata: { nightclass_uid: uid },
      }, { idempotencyKey: "nc-customer-" + uid });
      await db.from("nc_accounts").upsert({
        user_id: uid,
        customer_id: created.id,
      }, { onConflict: "user_id", ignoreDuplicates: true }).throwOnError();
      const { data: row } = await db.from("nc_accounts").select("customer_id")
        .eq("user_id", uid).single().throwOnError();
      customer = row!.customer_id;
    }
    // Um único checkout por conta, mesmo com cliques simultâneos em planos diferentes.
    const now = Date.now();
    const until = new Date(now + 35 * 60000).toISOString();
    const { data: lock } = await db.from("nc_accounts").update({
      checkout_until: until,
      checkout_plan: plan,
    })
      .eq("user_id", uid).or(
        "checkout_until.is.null,checkout_until.lt." +
          new Date(now).toISOString(),
      )
      .select("checkout_until").maybeSingle().throwOnError();
    if (!lock) {
      const open = await stripe.checkout.sessions.list({
        customer,
        status: "open",
        limit: 1,
      });
      const previous = open.data[0];
      if (previous?.url && previous.metadata?.plan === plan) {
        return reply({ url: previous.url });
      }
      return reply({ error: "busy" }, 409);
    }
    const session = await stripe.checkout.sessions.create({
      customer,
      mode: "subscription",
      payment_method_types: ["card"],
      metadata: { plan },
      line_items: [{ price: offer.id, quantity: 1 }],
      expires_at: Math.floor(Date.parse(until) / 1000),
      success_url: back + "?checkout=ok",
      cancel_url: back + "?checkout=cancel",
    }, { idempotencyKey: "nc-" + uid + "-" + now });
    return reply({ url: session.url });
  } catch (e) {
    console.error("premium", e instanceof Error ? e.name : "unknown");
    return reply({ error: "unavailable" }, 503);
  }
});
