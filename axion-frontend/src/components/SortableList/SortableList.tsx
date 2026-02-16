"use client";

import { useMemo, useState } from "react";
import { ListPage } from "@/components/ListPage/ListPage";

type Item = { name: string; image: string };
type Order = "asc" | "desc";

export function SortableList({
  title,
  items,
}: {
  title: string;
  items: Item[];
}) {
  const [order, setOrder] = useState<Order>("asc");

  const sortedItems = useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => {
      const A = a.name.toLowerCase();
      const B = b.name.toLowerCase();
      if (A < B) return order === "asc" ? -1 : 1;
      if (A > B) return order === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [items, order]);

  return (
    <ListPage
      title={title}
      items={sortedItems}
      actions={
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => setOrder("asc")}
            style={buttonStyle(order === "asc")}
            type="button"
          >
            A–Z
          </button>
          <button
            onClick={() => setOrder("desc")}
            style={buttonStyle(order === "desc")}
            type="button"
          >
            Z–A
          </button>
        </div>
      }
    />
  );
}

function buttonStyle(active: boolean): React.CSSProperties {
  return {
    height: 30,
    padding: "0 10px",
    borderRadius: 4,
    border: "1px solid rgba(0,0,0,0.15)",
    background: active ? "var(--white)" : "transparent",
    fontWeight: 700,
    fontSize: 12,
    cursor: "pointer",
  };
}
