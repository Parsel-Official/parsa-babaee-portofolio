"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    try {
      await fetch("/api/admin/logout", {
        method: "POST",
      });
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="rounded-[var(--radius-md)] border border-border px-5 py-2.5 text-sm transition hover:border-accent/50 disabled:opacity-60"
    >
      {loading ? "در حال خروج..." : "خروج"}
    </button>
  );
}