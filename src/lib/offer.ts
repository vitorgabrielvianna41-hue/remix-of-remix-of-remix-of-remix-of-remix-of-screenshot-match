export const offer = {
  name: "150 Guias Visuais GTA 6 — 14 Finais",
  priceInCents: 1000,
  guideCount: 150,
  endingCount: 14,
  endingsDelivered: true,
  guaranteeDays: 7,
  checkoutUrl: null as string | null,
  paymentType: "single" as const,
};

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}
