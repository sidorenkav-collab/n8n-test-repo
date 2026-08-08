export function Card({
  title,
  children,
  footer,
}: {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-surface p-4">
      <h2 className="text-sm font-medium text-muted">{title}</h2>
      <div className="mt-2">{children}</div>
      {footer ? <div className="mt-2 text-xs text-muted">{footer}</div> : null}
    </section>
  );
}

export function Stat({ value, tone }: { value: string; tone?: "danger" | "ok" }) {
  const colour =
    tone === "danger" ? "text-danger" : tone === "ok" ? "text-ok" : "text-foreground";
  return <p className={`tabular text-2xl font-semibold ${colour}`}>{value}</p>;
}
