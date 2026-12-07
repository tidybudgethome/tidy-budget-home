import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import Checklist from "./Checklist";

function Box({ label, children, tone = "panel" }: { label: string; children: ReactNode; tone?: "panel" | "rule" }) {
  return (
    <aside
      className={`not-prose my-10 ${tone === "panel" ? "bg-panel px-6 py-6 sm:px-8" : "border-y border-ink py-6"}`}
    >
      <p className="kicker mb-3 text-accent">{label}</p>
      <div className="box-body text-[17px] leading-relaxed text-ink">{children}</div>
    </aside>
  );
}

/** <SavingsBox amount="$25 to $35" period="week">Optional detail</SavingsBox> */
export function SavingsBox({
  amount,
  period = "month",
  children,
}: {
  amount: string;
  period?: string;
  children?: ReactNode;
}) {
  return (
    <aside className="not-prose my-10 border-l-2 border-accent pl-6">
      <p className="kicker text-accent">What you can save</p>
      <p className="mt-2 font-display text-[1.75rem] leading-tight text-ink">
        About {amount} per {period}
      </p>
      {children ? <div className="box-body mt-2 text-[16px] leading-relaxed text-muted">{children}</div> : null}
    </aside>
  );
}

/** <ShoppingList total="$22">markdown list</ShoppingList> */
export function ShoppingList({
  title = "Shopping list",
  total,
  children,
}: {
  title?: string;
  total?: string;
  children: ReactNode;
}) {
  return (
    <Box label={title} tone="rule">
      {children}
      {total ? (
        <p className="mt-4 flex justify-between border-t border-line pt-3 font-semibold">
          <span>Total</span>
          <span>{total}</span>
        </p>
      ) : null}
    </Box>
  );
}

/**
 * <KeyTakeaways> with a short Markdown list. Put it right after the intro:
 * search engines and AI assistants quote these direct answers.
 */
export function KeyTakeaways({ title = "Key takeaways", children }: { title?: string; children: ReactNode }) {
  return (
    <aside aria-label={title} className="not-prose key-takeaways my-10 border-y-2 border-ink py-6">
      <p className="kicker mb-4 text-accent">{title}</p>
      <div className="box-body text-[17px] leading-relaxed text-ink">{children}</div>
    </aside>
  );
}

/** <QuickTip>One short practical tip.</QuickTip> */
export function QuickTip({ children }: { children: ReactNode }) {
  return <Box label="Quick tip">{children}</Box>;
}

function A({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

function Img({ src = "", alt = "", ...rest }: ComponentPropsWithoutRef<"img">) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={String(src)} alt={alt} loading="lazy" decoding="async" width={1200} height={800} {...rest} />;
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}

export const mdxComponents = {
  a: A,
  img: Img,
  table: Table,
  SavingsBox,
  ShoppingList,
  QuickTip,
  KeyTakeaways,
  Checklist,
};
