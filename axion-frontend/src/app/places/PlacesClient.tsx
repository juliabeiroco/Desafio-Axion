"use client";

import { AuthGuard } from "@/components/AuthGuard/AuthGuard";
import { AppShell } from "@/components/AppShell/AppShell";
import { SortableList } from "@/components/SortableList/SortableList";

export function PlacesClient({
  items,
}: {
  items: { name: string; image: string }[];
}) {
  return (
    <AuthGuard>
      <AppShell active="places">
        <SortableList title="LIST OF PLACES" items={items} />
      </AppShell>
    </AuthGuard>
  );
}
