import { expect, test, vi } from "vitest";

test("usa um mock", () => {
  const valorNaoUsado = "exemplo";
  const funcaoSimulada = vi.fn();

  expect(funcaoSimulada).toBeDefined();
});

test("possui um expect que nunca é executado", () => {
  const executarExpect = false;

  if (executarExpect) {
    expect(executarExpect).toBe(true);
  }
});
