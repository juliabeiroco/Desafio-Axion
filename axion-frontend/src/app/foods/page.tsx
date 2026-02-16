import { FoodsClient } from "./FoodsClient";

type ApiFood = { id: number; name: string; link: string };

export default async function FoodsPage() {
  try {
    const res = await fetch("http://127.0.0.1:1337/foods", {
      cache: "no-store",
    });

    if (!res.ok) {
      return (
        <div>Erro ao buscar Foods: {res.status}</div>
      );
    }

    const data: ApiFood[] = await res.json();

    const items = data.map((item) => ({
      name: item.name,
      image: item.link.startsWith("http")
        ? item.link
        : item.link.startsWith("/imgs/")
        ? item.link
        : `http://127.0.0.1:1337${item.link}`,
    }));

    return <FoodsClient items={items} />;
  } catch {
    return (
      <div>
        Não foi possível conectar na API (verifique se está rodando em
        127.0.0.1:1337).
      </div>
    );
  }
}
