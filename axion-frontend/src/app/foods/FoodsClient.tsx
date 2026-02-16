"use client";

import { AuthGuard } from "@/components/AuthGuard/AuthGuard";
import { AppShell } from "@/components/AppShell/AppShell";
import { SortableList } from "@/components/SortableList/SortableList";

export function FoodsClient({
  items,
}: {
  items: { name: string; image: string }[];
}) {
  return (
    <AuthGuard>
      <AppShell active="foods">
        <SortableList title="LIST OF FOODS" items={items} />
      </AppShell>
    </AuthGuard>
  );
}
