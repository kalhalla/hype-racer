"use client";
import { useEffect, useState } from "react";
import { Trophy, Lock, Check, Share2, ChevronRight } from "lucide-react";
import { HYPE_GREEN, HYPE_BLACK, HYPE_GREEN_DEEP, COLOR_GOLD, COLOR_SILVER, COLOR_BRONZE } from "@/lib/brand";
import { makeLeaderboard, PRIZE_TIERS, type LeaderboardEntry } from "@/lib/mockData";

type Tab = "all-time" | "this-week" | "this-month";
type TrackFilter = "all" | "Le Mans" | "Silverstone" | "Monza";

export default function HubPage() {
  const [tab, setTab] = useState<Tab>("all-time");
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [lastRun, setLastRun] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("hype-racer:lastRun");
      if (raw) setLastRun(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    setLeaderboard(makeLeaderboard(lastRun?.initials ?? null, lastRun?.score ?? null, lastRun?.trackName ?? null));
  }, [lastRun]);

  const visibleEntries = leaderboard.filter(e => trackFilter === "all" || e.track === trackFilter).slice(0, 15);

  return (
    <div style={{ background: "#FAFAFA", minHeight: "calc(100dvh - 60px)", padding: "24px 16px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ background: HYPE_BLACK, padding: 20, marginBottom: 20 }}>
          <div className="italic-russo" style={{ fontSize: 28, color: HYPE_GREEN, transform: "skewX(-10deg)", display: "inline-block" }}>
            {lastRun ? `WELCOME BACK, ${lastRun.initials}` : "PLAYER HUB"}
          </div>
          {lastRun ? (
            <div className="italic-saira" style={{ color: "#FFF", fontSize: 14, marginTop: 6 }}>
              ▶ YOUR BEST: {lastRun.trackName} · {lastRun.score?.toLocaleString()} pts · GLOBAL RANK #234
            </div>
          ) : (
            <div className="italic-saira" style={{ color: "#FFF", fontSize: 14, marginTop: 6 }}>
              ▶ Race the game first to claim your spot
            </div>
          )}
        </div>

        {/* Leaderboards */}
        <Section title="Leaderboards" subtitle="Compete across all three circuits">
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
            {(["all-time", "this-week", "this-month"] as Tab[]).map(t => (
              <button key={t} onClick={() => setTab(t)} className="italic-saira" style={{
                padding: "6px 12px", fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase",
                background: tab === t ? HYPE_BLACK : "transparent",
                color: tab === t ? HYPE_GREEN : HYPE_BLACK,
                border: `2px solid ${HYPE_BLACK}`,
              }}>
                {t.replace("-", " ")}
              </button>
            ))}
            <div style={{ width: 1, background: "#CCC", margin: "0 6px" }} />
            {(["all", "Le Mans", "Silverstone", "Monza"] as TrackFilter[]).map(t => (
              <button key={t} onClick={() => setTrackFilter(t)} className="italic-saira" style={{
                padding: "6px 12px", fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase",
                background: trackFilter === t ? HYPE_GREEN : "transparent",
                color: HYPE_BLACK,
                border: `2px solid ${HYPE_BLACK}`,
              }}>
                {t === "all" ? "All Tracks" : t}
              </button>
            ))}
          </div>

          <div style={{ background: "#FFF", border: "1px solid #E0E0E0" }}>
            {visibleEntries.map((e, i) => {
              const pos = i + 1;
              const colour = pos === 1 ? COLOR_GOLD : pos === 2 ? COLOR_SILVER : pos === 3 ? COLOR_BRONZE : "transparent";
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", padding: "10px 14px",
                  background: e.isYou ? "#F0FFD0" : pos % 2 === 0 ? "#F9F9F9" : "#FFF",
                  borderBottom: "1px solid #EEE",
                }}>
                  <div style={{
                    width: 32, height: 32, background: colour !== "transparent" ? colour : "#EEE",
                    color: pos <= 3 ? HYPE_BLACK : "#666",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: 14,
                    marginRight: 12, transform: "skewX(-10deg)",
                  }}>
                    {pos}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="italic-saira" style={{ fontSize: 16, color: HYPE_BLACK }}>
                      {e.initials} {e.isYou && <span style={{ color: HYPE_GREEN_DEEP, fontSize: 11 }}>· YOU</span>}
                    </div>
                    <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.04em" }}>{e.track}</div>
                  </div>
                  <div className="italic-russo" style={{ fontSize: 18, color: HYPE_BLACK, transform: "skewX(-10deg)" }}>
                    {e.score.toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
          {lastRun && trackFilter === "all" && (
            <div style={{ marginTop: 8, padding: "10px 14px", background: HYPE_GREEN, fontSize: 13, fontWeight: 700 }}>
              Your global position: <strong>#234</strong> — {(234 - 15)} places to climb to enter the top page
            </div>
          )}
        </Section>

        {/* Prize Tiers */}
        <Section title="Prize Tiers" subtitle="Earn rewards as you climb">
          <div className="grid-3">
            <PrizeCard
              tier="WELCOME"
              status="Claimed"
              statusColor={HYPE_GREEN}
              accent={HYPE_GREEN}
              title={PRIZE_TIERS.welcome.description}
              code={PRIZE_TIERS.welcome.code}
            />
            <DigitalRewardsCard rewards={PRIZE_TIERS.digital} />
            <MonthlyChampionCard prizes={PRIZE_TIERS.monthly} />
          </div>
        </Section>

        {/* Refer a Friend */}
        <Section title="Refer a Friend" subtitle="Share Hype Racer">
          <div style={{ background: HYPE_BLACK, color: "#FFF", padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Share2 size={24} color={HYPE_GREEN} />
              <div className="italic-russo" style={{ fontSize: 22, color: HYPE_GREEN, transform: "skewX(-10deg)", display: "inline-block" }}>SHARE & EARN</div>
            </div>
            <div style={{ fontSize: 14, opacity: 0.85 }}>
              When a friend plays and signs up, you both get an extra <strong style={{ color: HYPE_GREEN }}>10% off</strong> your next hype.com order.
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["WhatsApp", "X / Twitter", "Instagram", "Copy Link"].map(p => (
                <button key={p} className="italic-saira" style={{
                  padding: "8px 14px", fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase",
                  background: HYPE_GREEN, color: HYPE_BLACK, border: "none",
                }}>{p}</button>
              ))}
            </div>
            <div style={{ fontSize: 11, opacity: 0.55, fontStyle: "italic" }}>Prototype — share buttons are illustrative.</div>
          </div>
        </Section>

        {/* Footer */}
        <div style={{ marginTop: 24, padding: "16px 0", borderTop: "1px solid #DDD", fontSize: 12, color: "#888", textAlign: "center" }}>
          Powered by Hype Energy · Hype Racer is a branded game prototype · Numbers and rewards illustrative
        </div>
      </div>
    </div>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ marginBottom: 12 }}>
        <div className="italic-russo" style={{ fontSize: 26, color: HYPE_BLACK, transform: "skewX(-10deg)", display: "inline-block" }}>
          {title.toUpperCase()}
        </div>
        {subtitle && <div className="italic-saira" style={{ fontSize: 13, color: "#666", marginTop: 2 }}>▶ {subtitle.toUpperCase()}</div>}
      </div>
      {children}
    </div>
  );
}

function PrizeCard({ tier, status, statusColor, accent, title, code }: { tier: string; status: string; statusColor: string; accent: string; title: string; code: string }) {
  return (
    <div style={{ background: "#FFF", border: `3px solid ${HYPE_BLACK}`, padding: 16, boxShadow: `5px 5px 0 ${accent}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div className="italic-saira" style={{ fontSize: 12, color: "#888", letterSpacing: "0.08em" }}>{tier}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: HYPE_GREEN_DEEP, fontWeight: 700 }}>
          <Check size={12} /> {status}
        </div>
      </div>
      <div className="italic-russo" style={{ fontSize: 20, color: HYPE_BLACK, marginBottom: 12, lineHeight: 1.1 }}>
        {title}
      </div>
      <div style={{ background: HYPE_BLACK, padding: 10, marginBottom: 8 }}>
        <div className="italic-saira" style={{ fontSize: 11, color: HYPE_GREEN, letterSpacing: "0.08em" }}>YOUR CODE</div>
        <div className="italic-russo" style={{ fontSize: 16, color: "#FFF", marginTop: 2, transform: "skewX(-10deg)", display: "inline-block" }}>
          {code}
        </div>
      </div>
      <button style={{ width: "100%", background: HYPE_GREEN, color: HYPE_BLACK, padding: "8px 12px", border: "none", fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: 14, transform: "skewX(-10deg)" }}>
        SHOP HYPE.COM ▶
      </button>
    </div>
  );
}

function DigitalRewardsCard({ rewards }: { rewards: any[] }) {
  const unlocked = rewards.filter(r => r.unlocked).length;
  return (
    <div style={{ background: "#FFF", border: `3px solid ${HYPE_BLACK}`, padding: 16, boxShadow: `5px 5px 0 #1E5DBF` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div className="italic-saira" style={{ fontSize: 12, color: "#888", letterSpacing: "0.08em" }}>DIGITAL</div>
        <div style={{ fontSize: 11, color: "#666", fontWeight: 700 }}>{unlocked} / {rewards.length} UNLOCKED</div>
      </div>
      <div className="italic-russo" style={{ fontSize: 20, color: HYPE_BLACK, marginBottom: 12, lineHeight: 1.1 }}>
        Digital Rewards
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {rewards.map((r, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: 8, background: r.unlocked ? "#F0FFD0" : "#F5F5F5", border: `1px solid ${r.unlocked ? HYPE_GREEN_DEEP : "#DDD"}` }}>
            {r.unlocked ? <Check size={14} color={HYPE_GREEN_DEEP} /> : <Lock size={12} color="#888" />}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: HYPE_BLACK }}>{r.name}</div>
              <div style={{ fontSize: 11, color: "#888" }}>{r.unlock}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MonthlyChampionCard({ prizes }: { prizes: any[] }) {
  return (
    <div style={{ background: "#FFF", border: `3px solid ${HYPE_BLACK}`, padding: 16, boxShadow: `5px 5px 0 #FFD700` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div className="italic-saira" style={{ fontSize: 12, color: "#888", letterSpacing: "0.08em" }}>MONTHLY</div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#FFB700", fontWeight: 700 }}>
          <Trophy size={12} /> COMPETING
        </div>
      </div>
      <div className="italic-russo" style={{ fontSize: 20, color: HYPE_BLACK, marginBottom: 12, lineHeight: 1.1 }}>
        Monthly Champion
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {prizes.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "baseline", padding: "6px 8px", background: i === 0 ? "#FFF8DC" : "transparent", border: i === 0 ? "1px solid #FFD700" : "1px solid transparent" }}>
            <div className="italic-russo" style={{ fontSize: 14, color: HYPE_BLACK, transform: "skewX(-10deg)", minWidth: 44 }}>{p.rank}</div>
            <div style={{ fontSize: 13, color: HYPE_BLACK }}>{p.prize}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, padding: 8, background: HYPE_BLACK, color: "#FFF", textAlign: "center", fontSize: 12 }}>
        Month resets in <strong style={{ color: HYPE_GREEN }}>11d 04h 23m</strong>
      </div>
    </div>
  );
}
