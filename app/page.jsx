import { Suspense } from "react";
import { notFound } from "next/navigation";
import Celebration from "./celebration";

const TABNEWS_URL = "https://www.tabnews.com.br";
const CONTENTS_API_URL =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";
const CONTENT_COUNT_FORMATTER = new Intl.NumberFormat("pt-BR");

async function getTotalContents() {
  try {
    const response = await fetch(CONTENTS_API_URL, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(
        `Falha ao consultar a API do TabNews: ${response.status}`,
      );
    }

    const totalHeader = response.headers.get("x-pagination-total-rows");
    if (totalHeader === null) return null;

    const total = Number(totalHeader);

    return Number.isFinite(total) ? total : null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

async function ContentCounter() {
  const totalContents = await getTotalContents();

  if (totalContents === null) {
    return (
      <p className="counter counter-unavailable">
        Não foi possível carregar o total de conteúdos agora.
      </p>
    );
  }

  return (
    <p className="counter">
      <strong>{CONTENT_COUNT_FORMATTER.format(totalContents)}</strong>
      <span>conteúdos publicados no TabNews</span>
    </p>
  );
}

export default function Home() {
  notFound();

  return (
    <>
      <Celebration />

      <main className="card">
        <span className="badge">🚧 Em construção</span>

        <h1>
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </h1>

        <Suspense
          fallback={
            <p className="counter counter-loading">
              Carregando total de conteúdos...
            </p>
          }
        >
          <ContentCounter />
        </Suspense>

        <a
          className="official-link"
          href={TABNEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visitar o site oficial
          <span aria-hidden="true">↗</span>
        </a>
      </main>
    </>
  );
}
