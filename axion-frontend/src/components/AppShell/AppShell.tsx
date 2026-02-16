"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./AppShell.module.css";
import Image from "next/image"

export function AppShell({
  active,
  children,
}: {
  active: "foods" | "people" | "places";
  children: React.ReactNode;
}) {
  const router = useRouter();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  }

  return (
    <div>
      <header className={styles.header}>
        <div className={styles.logo}>
          <Image src="/assets/logo.png" 
          alt="Orange Logo" 
          width={140} 
          height={32} />
        </div>

        <nav className={styles.nav}>
          <Link
            className={active === "foods" ? styles.active : styles.inactive}
            href="/foods"
          >
            FOODS
          </Link>

          <Link
            className={active === "people" ? styles.active : styles.inactive}
            href="/people"
          >
            PEOPLE
          </Link>

          <Link
            className={active === "places" ? styles.active : styles.inactive}
            href="/places"
          >
            PLACES
          </Link>
        </nav>

        <div className={styles.logoutWrapper}>
          <button onClick={logout} className={styles.logout}>
            LOGOUT
          </button>
        </div>
      </header>


      <main className={styles.main}>{children}</main>
    </div>
  );
}
