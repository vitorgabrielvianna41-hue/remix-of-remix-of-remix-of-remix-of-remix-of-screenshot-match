import { render, screen } from "@testing-library/react";
import type { FC } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

// The seller's rule: social proof sits directly under the offer, and the
// guarantee comes after the social proof.
describe("Ordem da página de vendas", () => {
  it("mostra as provas sociais logo abaixo do plano e a garantia depois delas", () => {
    const Component = Route.options.component as FC;
    render(<Component />);

    const order = Array.from(document.querySelectorAll("main > section")).map(
      section => section.className.split(" ")[0],
    );
    const offer = order.indexOf("offer-section");
    const social = order.indexOf("social-section");
    const guarantee = order.indexOf("guarantee-section");

    expect(offer).toBeGreaterThanOrEqual(0);
    expect(social).toBe(offer + 1);
    expect(guarantee).toBe(social + 1);
  });

  it("mostra os quatro depoimentos enviados pelo vendedor", () => {
    const Component = Route.options.component as FC;
    render(<Component />);

    for (const name of ["Gabriel Santos", "Lucas Ferreira", "Rafael Costa", "Matheus Oliveira"]) {
      expect(screen.getAllByText(name).length).toBeGreaterThan(0);
    }
  });
});
