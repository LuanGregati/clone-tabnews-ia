import { expect, inject, test } from "vitest";

test("a página inicial retorna 200 e informa que está em construção", async () => {
  const response = await fetch(inject("baseUrl"), {
    signal: AbortSignal.timeout(25000),
  });

  expect(response.status).toBe(200);
  expect(await response.text()).toMatch(/Em construção/i);
});

test("uma rota inexistente retorna 404", async () => {
  const response = await fetch(`${inject("baseUrl")}/pagina-inexistente`, {
    signal: AbortSignal.timeout(25000),
  });

  expect(response.status).toBe(404);
  await response.body?.cancel();
});
