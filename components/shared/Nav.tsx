"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HYPE_BLACK, HYPE_GREEN, HYPE_GREEN_DEEP } from "@/lib/brand";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/race", label: "Race" },
  { href: "/hub", label: "Hub" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav style={{
      background: HYPE_BLACK,
      padding: "12px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottom: `4px solid ${HYPE_GREEN}`,
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <Link href="/" style={{
        fontFamily: "'Russo One', sans-serif",
        fontStyle: "italic",
        fontSize: 24,
        color: HYPE_GREEN,
        letterSpacing: "-0.02em",
        transform: "skewX(-10deg)",
        display: "inline-block",
      }}>
        HYPE RACER
      </Link>
      <div style={{ display: "flex", gap: 4 }}>
        {NAV_ITEMS.map(item => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="italic-saira"
              style={{
                color: active ? HYPE_BLACK : HYPE_GREEN,
                background: active ? HYPE_GREEN : "transparent",
                padding: "6px 12px",
                fontSize: 14,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
