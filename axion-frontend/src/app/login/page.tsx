"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./login.module.css";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const next = searchParams.get("next") || "/foods";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://127.0.0.1:1337/auth/local", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: email.trim(),
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          data?.message?.[0]?.messages?.[0]?.message || "Falha no login"
        );
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.jwt);
      localStorage.setItem("user", JSON.stringify(data.user));

      router.push(next);
    } catch {
      setError("Não foi possível conectar na API.");
    } finally {
      setLoading(false);
    }
  }

    return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.card}>
          <div className={styles.brand}>
            <Image
              className={styles.logo}
              src="/assets/logo.png"
              alt="Orange"
              width={180}
              height={40}
              priority
            />
          </div>

          <form onSubmit={onSubmit} className={styles.form}>
            <label className={styles.label}>
              Email
              <div className={styles.inputWrap}>
                <input
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seunome@email.com"
                  type="email"
                  required
                />
                <Image
                  className={styles.icon}
                  src="/assets/mail.png"
                  alt=""
                  width={16}
                  height={16}
                />
              </div>
            </label>

            <label className={styles.label}>
              Password
              <div className={styles.inputWrap}>
                <input
                  className={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  type={show ? "text" : "password"}
                  required
                />
                <Image
                  className={styles.icon}
                  src="/assets/lock.png"
                  alt=""
                  width={16}
                  height={16}
                />
              </div>
            </label>

            <label className={styles.smallRow}>
              <input
                type="checkbox"
                checked={show}
                onChange={(e) => setShow(e.target.checked)}
              />
              Mostrar a senha.
            </label>

            <div className={styles.help}>Problemas para acessar sua conta?</div>

            {error ? <div className={styles.error}>{error}</div> : null}

            <button className={styles.button} disabled={loading} type="submit">
              {loading ? "Entrando..." : "Acessar"}
            </button>

            <div className={styles.dividerRow}>
              <div className={styles.divider} />
              <span className={styles.dividerText}>ou</span>
              <div className={styles.divider} />
            </div>

            <button className={styles.secondaryButton} type="button">
              Cadastrar
            </button>

            <div className={styles.footerLinks}>
              <span>Termos de uso</span> • <span>Política de privacidade</span>
            </div>
          </form>
        </div>
      </div>

      <div className={styles.right} />
    </div>
  );
}
