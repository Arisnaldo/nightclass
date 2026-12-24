import {
  account,
  auth,
  best,
  readLocal,
  request,
  selected,
  sync,
} from "./premium-client.js";
const el = (id) => document.getElementById(id);
const status = (message) => {
  el("status").textContent = message;
};
const plan = () => document.querySelector("input[name=plan]:checked").value;
const saved = localStorage.getItem("nc-test-plan");
if (saved === "year") document.querySelector("[value=year]").checked = true;
function terms() {
  localStorage.setItem("nc-test-plan", plan());
  el("terms").textContent = "Renovação " +
    (plan() === "year" ? "anual" : "mensal") +
    " simulada. Cancele no painel da assinatura.";
}
document.querySelectorAll("[name=plan]").forEach((i) => i.onchange = terms);
terms();
let user;
const messages = {
  billing_setup:
    "A integração de teste ainda não está pronta. As lições gratuitas continuam disponíveis.",
  auth: "Entre novamente para acessar sua conta.",
  existing: "Já existe uma assinatura. Atualize a página para conferir.",
  busy:
    "Já existe uma tentativa em andamento. Retome o mesmo plano ou espere até 35 minutos para trocar.",
  over_email_send_rate_limit:
    "O limite de e-mails do teste foi atingido. Tente novamente mais tarde.",
  otp_expired: "O link expirou. Solicite outro e abra neste navegador.",
};
async function run(fn, button) {
  if (button) button.disabled = true;
  try {
    await fn();
  } catch (e) {
    status(
      messages[e.code] || messages[e.message] ||
        "Não foi possível concluir agora. Confira a conexão e tente novamente.",
    );
  } finally {
    if (button) button.disabled = false;
  }
}
el("login").onsubmit = (e) => {
  e.preventDefault();
  run(async () => {
    const { error } = await auth.signInWithOtp({
      email: el("email").value.trim(),
      options: { emailRedirectTo: location.origin + "/premium.html" },
    });
    if (error) throw error;
    status(
      "Confira seu e-mail e abra o link de acesso neste navegador. Nenhuma cobrança foi feita.",
    );
  }, e.submitter);
};
el("exit").onclick = () =>
  run(async () => {
    localStorage.removeItem(selected);
    const { error } = await auth.signOut({ scope: "local" });
    if (error) throw error;
    location.replace("index.html");
  }, el("exit"));
for (
  const [id, action, host] of [["pay", "checkout", "checkout.stripe.com"], [
    "manage",
    "portal",
    "billing.stripe.com",
  ]]
) {
  el(id).onclick = () =>
    run(async () => {
      status("Abrindo a Stripe em modo de teste…");
      const result = await request(user, action, { plan: plan() });
      const url = new URL(result.url);
      if (url.protocol !== "https:" || url.hostname !== host) {
        throw Error("url");
      }
      location.assign(url.href);
    }, el(id));
}
function graph(done) {
  const { levels, lessons } = window.NC_DATA;
  const completed = lessons.filter((l) => done[l.id]);
  el("count").textContent = completed.length + " / " + lessons.length;
  el("stars").textContent = completed.reduce((n, l) => n + done[l.id], 0) +
    " / " + lessons.length * 3;
  el("perfect").textContent = completed.filter((l) => done[l.id] === 3).length +
    " lições";
  el("levels").replaceChildren();
  el("review").replaceChildren();
  for (const level of levels) {
    const row = document.createElement("div"),
      bar = document.createElement("progress");
    bar.max = lessons.filter((l) => l.level === level.n).length;
    bar.value = completed.filter((l) => l.level === level.n).length;
    row.textContent = level.name + " · " + bar.value + "/" + bar.max;
    bar.setAttribute("aria-label", level.name);
    row.append(bar);
    el("levels").append(row);
  }
  const review = completed.filter((l) => done[l.id] < 3).sort((a, b) =>
    done[a.id] - done[b.id]
  ).slice(0, 5);
  for (const l of review) {
    const link = document.createElement("a"),
      score = document.createElement("span");
    link.href = "index.html?praticar=" + encodeURIComponent(l.id);
    link.textContent = l.title;
    score.textContent = done[l.id] + " / 3 ★";
    link.append(score);
    el("review").append(link);
  }
  if (!review.length) {
    el("review").textContent = completed.length
      ? "Todas as lições concluídas têm três estrelas."
      : "Ao terminar uma lição, você verá aqui o que pode melhorar.";
  }
  const guest = best(readLocal("nightclass-v1").done);
  const canImport = Object.keys(guest).some((k) => guest[k] > (done[k] || 0));
  el("import").hidden = !canImport;
  el("hint").textContent = canImport
    ? "Importe apenas se as estrelas do modo gratuito forem suas. O original fica neste navegador."
    : "Suas estrelas estão sincronizadas. A lista de erros fica neste navegador.";
  el("import").onclick = () =>
    run(async () => {
      graph(await sync(user, guest));
      status("Estrelas importadas. As melhores notas foram mantidas.");
    }, el("import"));
}
run(async () => {
  user = await account();
  if (!user) {
    localStorage.removeItem(selected);
    el("login").hidden = false;
    status(
      location.hash.includes("error")
        ? "O link não funcionou. Peça um novo link neste navegador."
        : "",
    );
    return;
  }
  el("identity").textContent = user.email;
  el("exit").hidden = false;
  const result = await request(user, "status");
  el("manage").hidden = !result.customer;
  if (!result.active) {
    localStorage.removeItem(selected);
    el("pay").hidden = result.pending;
    status(
      result.pending
        ? "Verifique a situação do pagamento em Gerenciar assinatura."
        : new URLSearchParams(location.search).get("checkout") === "ok"
        ? "Aguardando confirmação da Stripe. Atualize a página em instantes."
        : "Você está conectado. Use somente dados de teste.",
    );
    return;
  }
  el("offers").hidden = true;
  el("title").textContent = "Seu progresso";
  el("lead").textContent =
    "Acompanhe suas melhores notas e retome as lições que pedem mais prática.";
  const scores = await sync(user);
  localStorage.setItem(selected, user.id);
  graph(scores);
  el("progress").hidden = false;
  status(
    (result.cancel ? "Acesso até " : "Próxima renovação simulada em ") +
      new Date(result.expires * 1000).toLocaleDateString("pt-BR") + ".",
  );
});
