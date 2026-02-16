"use client";

import { AuthGuard } from "@/components/AuthGuard/AuthGuard";
import { AppShell } from "@/components/AppShell/AppShell";
import { SortableList } from "@/components/SortableList/SortableList";

export function PeopleClient({
  items,
}: {
  items: { name: string; image: string }[];
}) {
  return (
    <AuthGuard>
      <AppShell active="people">
        <SortableList title="LIST OF PLEOPLE" items={items} />
      </AppShell>
    </AuthGuard>
  );
}
