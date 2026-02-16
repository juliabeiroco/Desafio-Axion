import { AppShell } from "@/components/AppShell/AppShell";
import { SortableList } from "@/components/SortableList/SortableList";

type ApiItem = { id: number; name: string; link: string };

export default async function PeoplePage() {
  try {
    const res = await fetch("http://127.0.0.1:1337/people", { cache: "no-store" });

    if (!res.ok) {
      return (
        <AppShell active="people">
          <div>Erro ao buscar People: {res.status}</div>
        </AppShell>
      );
    }

    const data: ApiItem[] = await res.json();

    const items = data.map((item) => ({
    name: item.name,
    image: item.link.startsWith("http")
        ? item.link
        : item.link.startsWith("/imgs/")
        ? item.link
        : `http://127.0.0.1:1337${item.link}`,
    }));


    return (
      <AppShell active="people">
        <SortableList title="LIST OF PEOPLE" items={items} />
      </AppShell>
    );
  } catch {
    return (
      <AppShell active="people">
        <div>Não foi possível conectar na API (127.0.0.1:1337).</div>
      </AppShell>
    );
  }
}
