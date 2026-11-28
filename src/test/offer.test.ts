import { describe, expect, it } from "vitest";
import { offer } from "@/lib/offer";

describe("Oferta do guia visual", () => {
  it("custa R$ 10,00", () => { expect(offer.priceInCents).toBe(1000); });
  it("inclui 150 guias visuais", () => { expect(offer.guideCount).toBe(150); });
  it("entrega os 14 finais", () => { expect(offer.endingCount).toBe(14); });
  it("apresenta os finais como entregues, não como proposta", () => { expect(offer.endingsDelivered).toBe(true); });
  it("é um pagamento único", () => { expect(offer.paymentType).toBe("single"); });
  it("oferece os 7 dias de garantia confirmados pelo vendedor", () => { expect(offer.guaranteeDays).toBe(7); });
});
