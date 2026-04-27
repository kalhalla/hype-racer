import Link from "next/link";
import { HYPE_GREEN, HYPE_BLACK, HYPE_GREEN_DEEP } from "@/lib/brand";

export default function HomePage() {
  return (
    <div style={{ background: HYPE_GREEN, minHeight: "calc(100dvh - 60px)", padding: "32px 20px" }}>
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        {/* Hero */}
        <div style={{ marginBottom: 28 }}>
          <h1 className="italic-russo" style={{
            fontSize: "clamp(48px, 9vw, 88px)",
            color: HYPE_BLACK,
            lineHeight: 0.9,
            transform: "skewX(-10deg)",
            display: "inline-block",
            textShadow: `4px 4px 0 ${HYPE_GREEN_DEEP}`,
          }}>
            HYPE RACER
          </h1>
          <p className="italic-saira" style={{ fontSize: 18, marginTop: 12, color: HYPE_BLACK }}>
            ▶ A BRANDED GAME PROTOTYPE FOR HYPE ENERGY
          </p>
        </div>

        {/* Framing paragraph */}
        <div style={{
          background: HYPE_BLACK,
          color: "#FFF",
          padding: 24,
          marginBottom: 28,
          fontSize: 16,
          lineHeight: 1.55,
        }}>
          <p style={{ marginBottom: 12 }}>
            This is a working prototype of <strong style={{ color: HYPE_GREEN }}>Hype Racer</strong>, built for Hype Energy. It demonstrates three things:
          </p>
          <ol style={{ paddingLeft: 20, marginBottom: 12 }}>
            <li style={{ marginBottom: 6 }}>A playable consumer experience — the racing game itself.</li>
            <li style={{ marginBottom: 6 }}>A commercial activation layer — lead capture, prize tiers, distributor mechanics.</li>
            <li>A measurement framework — what success would look like in numbers.</li>
          </ol>
          <p style={{ fontSize: 14, color: "#CCC", borderTop: "1px solid #333", paddingTop: 12, marginTop: 12 }}>
            The game is fully functional. The Hub and Dashboard are visual prototypes — no real emails are captured, no real prizes are fulfilled, all dashboard figures are illustrative. The intent is to show what could be built so we can have an informed conversation about whether to go further.
          </p>
        </div>

        {/* Three cards */}
        <div className="grid-3" style={{ gap: 16 }}>
          <CardLink
            href="/race"
            label="Play the Game"
            sublabel="The racer · Le Mans, Silverstone, Monza · 60 seconds"
            accent="left"
          />
          <CardLink
            href="/hub"
            label="Player Hub"
            sublabel="Email capture · prize tiers · leaderboards"
            accent="centre"
          />
          <CardLink
            href="/dashboard"
            label="Brand Dashboard"
            sublabel="Measurement framework · distributor view"
            accent="right"
          />
        </div>

        {/* Footer */}
        <div style={{
          marginTop: 36,
          paddingTop: 16,
          borderTop: `2px solid ${HYPE_BLACK}`,
          fontSize: 13,
          color: HYPE_BLACK,
          opacity: 0.7,
        }}>
          Prototype by Khalifa Saber · April 2026 · Built on Next.js + Vercel
        </div>
      </div>
    </div>
  );
}

function CardLink({ href, label, sublabel }: { href: string; label: string; sublabel: string; accent?: string }) {
  return (
    <Link href={href} style={{
      background: HYPE_BLACK,
      color: HYPE_GREEN,
      padding: 24,
      display: "block",
      border: `4px solid ${HYPE_BLACK}`,
      boxShadow: `6px 6px 0 ${HYPE_GREEN_DEEP}`,
      transition: "transform 100ms ease-out",
    }}>
      <div className="italic-russo" style={{ fontSize: 22, lineHeight: 1.05, transform: "skewX(-10deg)" }}>
        {label.toUpperCase()}
      </div>
      <div className="italic-saira" style={{ fontSize: 13, color: "#FFF", marginTop: 10, opacity: 0.85 }}>
        ▶ {sublabel}
      </div>
    </Link>
  );
}
