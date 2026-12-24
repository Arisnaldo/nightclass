import {
  cleanScores,
  isPaid,
  plans,
} from "../supabase/functions/premium/rules.ts";
import lessons from "../supabase/functions/premium/lessons.json" with {
  type: "json",
};
function ok(value: unknown) {
  if (!value) throw Error("falha na verificação");
}
Deno.test("as 100 lições têm o mesmo ID no site e no servidor", async () => {
  const src = await Deno.readTextFile("docs/js/lessons.js");
  const ids = Array.from(src.matchAll(/"id"\s*:\s*"([^"]+)"/g), (m) => m[1]);
  ok(ids.length === 100 && JSON.stringify(ids) === JSON.stringify(lessons));
});
Deno.test("só aceita estrelas inteiras de lições cadastradas", () => {
  ok(cleanScores({ animais: 3, frutas: 2 })?.animais === 3);
  for (
    const bad of [
      null,
      [],
      { falsa: 2 },
      { animais: 4 },
      { animais: 0 },
      { animais: "2" },
      { animais: 1.1 },
      { admin: true },
    ]
  ) ok(cleanScores(bad) === null);
});
Deno.test("assinatura vigente, em modo de teste e com preço do catálogo", () => {
  for (const plan of Object.values(plans)) {
    const sub = {
      status: "active",
      livemode: false,
      items: { data: [{ price: { id: plan.id }, current_period_end: 100 }] },
    };
    ok(isPaid(sub, 99999));
    ok(!isPaid(sub, 100000));
    for (
      const status of ["unpaid", "canceled", "incomplete", "past_due", "paused"]
    ) ok(!isPaid({ ...sub, status }, 0));
    ok(!isPaid({ ...sub, livemode: true }, 0));
    sub.items.data[0].price.id = "outro";
    ok(!isPaid(sub, 0));
  }
});
