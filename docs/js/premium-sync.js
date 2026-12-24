import { account, selected, sync } from "./premium-client.js";
let updating = false, queued = false;
async function refresh() {
  if (updating) {
    queued = true;
    return;
  }
  updating = true;
  try {
    const user = await account();
    if (!user || user.id !== localStorage.getItem(selected)) {
      throw Error("auth");
    }
    const done = await sync(user);
    window.dispatchEvent(
      new CustomEvent("nc-cloud", { detail: { id: user.id, done } }),
    );
  } catch (e) {
    if (["auth", "subscription"].includes(e.message)) {
      localStorage.removeItem(selected);
    }
    window.dispatchEvent(
      new CustomEvent("nc-cloud", { detail: { error: true } }),
    );
  } finally {
    updating = false;
    if (queued) {
      queued = false;
      refresh();
    }
  }
}
window.addEventListener("nc-finish", refresh);
window.addEventListener("online", refresh);
refresh();
