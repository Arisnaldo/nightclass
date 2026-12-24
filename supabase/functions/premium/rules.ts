import lessons from "./lessons.json" with { type: "json" };
export const plans = {
  month: { id: "price_1UqJRE0iFmgwbCl98ViI03EU", cents: 1490 },
  year: { id: "price_1UqJRP0iFmgwbCl9NKR8KHzW", cents: 11990 },
};
export function cleanScores(scores: unknown) {
  if (!scores || typeof scores !== "object" || Array.isArray(scores)) {
    return null;
  }
  const result: Record<string, number> = {};
  for (const [id, score] of Object.entries(scores)) {
    if (!lessons.includes(id) || ![1, 2, 3].includes(score)) return null;
    result[id] = score;
  }
  return result;
}

type Subscription = {
  status: string;
  livemode: boolean;
  items: { data: { price: { id: string }; current_period_end: number }[] };
};
export function isPaid(sub: Subscription, now = Date.now()) {
  return sub.livemode === false && sub.status === "active" &&
    sub.items.data.some((item) =>
      Object.values(plans).some((p) => p.id === item.price.id) &&
      item.current_period_end * 1000 > now
    );
}
