import Image from "next/image";

export function LogoMark({ size = 40 }: { size?: number }) {
  return <Image src="/images/logo-tbh.webp" alt="" width={size} height={size} className="shrink-0 rounded-full" />;
}

export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark size={size === "lg" ? 52 : 40} />
      <span
        className={`font-display font-medium leading-none tracking-tight text-ink ${size === "lg" ? "text-3xl sm:text-4xl" : "text-2xl"}`}
      >
        Tidy Budget Home
      </span>
    </span>
  );
}
