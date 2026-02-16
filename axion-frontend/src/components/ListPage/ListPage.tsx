import styles from "./ListPage.module.css";

export function ListPage({
  title,
  items,
  actions,
}: {
  title: string;
  items: { name: string; image: string }[];
  actions?: React.ReactNode;
}) {
  return (
    <div>
      <div style={{ marginBottom: 14 }}>
        <div className={styles.headerRow}>
          <div className={styles.title}>{title}</div>
          {actions ? <div>{actions}</div> : null}
        </div>

        <div className={styles.gradientLine} />
      </div>

      <div className={styles.grid}>
        {items.map((it) => (
          <div
            key={it.name}
            className={styles.card}
            style={{
              backgroundImage: `linear-gradient(to top, rgba(0,0,0,.35), rgba(0,0,0,0)), url(${it.image})`,
            }}
          >
            <div className={styles.cardLabel}>{it.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
