"use client";
import { useState } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Users, ShoppingCart, MapPin, PieChart as PieIcon, Target, AlertTriangle } from "lucide-react";
import {
  HYPE_GREEN, HYPE_BLACK, HYPE_GREEN_DEEP, ACCENT_LE_MANS, ACCENT_SILVERSTONE, ACCENT_MONZA,
} from "@/lib/brand";
import {
  TERRITORIES, PLAYS_PER_DAY, TOTAL_PLAYS, UNIQUE_PLAYERS, AVG_SESSION_SECONDS, REPEAT_PLAY_RATE,
  SIGNUPS_BY_TERRITORY, TOTAL_SIGNUPS, PLAY_TO_SIGNUP_RATE,
  CODES_ISSUED, CODES_REDEEMED, REDEMPTION_RATE, AVG_BASKET_SIZE, ATTRIBUTED_REVENUE,
  ACTIVE_ACTIVATIONS, AUDIENCE_AGE, AUDIENCE_GENDER, AUDIENCE_DEVICE,
  ESTIMATED_CPA, BENCHMARK_LTV, IMPLIED_ROI,
  type TerritoryKey,
} from "@/lib/mockData";

const PIE_COLORS = [HYPE_GREEN, ACCENT_SILVERSTONE, ACCENT_LE_MANS, ACCENT_MONZA, "#999"];

export default function DashboardPage() {
  const [territory, setTerritory] = useState<TerritoryKey>("all");

  return (
    <div style={{ background: "#FAFAFA", minHeight: "calc(100dvh - 60px)", padding: "20px 16px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        {/* Watermark banner */}
        <div className="watermark-banner">
          <strong style={{ display: "block", marginBottom: 4, fontSize: 14 }}>⚠ ILLUSTRATIVE DASHBOARD</strong>
          All figures projected from comparable branded campaigns. This view demonstrates the measurement framework, not actual results. Real data would require Supabase integration, GA4, and 6–8 weeks of development.
        </div>

        {/* Page title */}
        <div style={{ marginBottom: 16 }}>
          <div className="italic-russo" style={{ fontSize: 36, color: HYPE_BLACK, transform: "skewX(-10deg)", display: "inline-block" }}>
            BRAND DASHBOARD
          </div>
          <div className="italic-saira" style={{ fontSize: 14, color: "#666", marginTop: 4 }}>
            ▶ WHAT HYPE RACER WOULD TELL YOU EACH MONTH
          </div>
        </div>

        {/* Territory selector */}
        <div style={{ background: HYPE_BLACK, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <MapPin size={16} color={HYPE_GREEN} />
            <span className="italic-saira" style={{ color: HYPE_GREEN, fontSize: 13, letterSpacing: "0.06em" }}>TERRITORY</span>
          </div>
          <select
            value={territory}
            onChange={e => setTerritory(e.target.value as TerritoryKey)}
            style={{
              background: HYPE_GREEN, color: HYPE_BLACK, border: "none",
              padding: "6px 12px", fontSize: 13, fontFamily: "inherit", fontWeight: 700,
            }}
          >
            {TERRITORIES.map(t => <option key={t.key} value={t.key}>{t.label}</option>)}
          </select>
          <div style={{ flex: 1 }} />
          <div className="italic-saira" style={{ color: "#888", fontSize: 11, letterSpacing: "0.04em" }}>
            VIEWING: {TERRITORIES.find(t => t.key === territory)?.label.toUpperCase()}
          </div>
        </div>

        {/* Panel 1: Plays and Engagement */}
        <div className="dashboard-card" style={{ marginBottom: 24 }}>
          <PanelHeader icon={<TrendingUp size={16} />} title="Plays & Engagement" caveat="Last 30 days · projected" />
          <div className="grid-2" style={{ marginTop: 16, gap: 24 }}>
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
                <Metric label="TOTAL PLAYS" value={TOTAL_PLAYS.toLocaleString()} />
                <Metric label="UNIQUE PLAYERS" value={UNIQUE_PLAYERS.toLocaleString()} />
                <Metric label="AVG SESSION" value={`${Math.floor(AVG_SESSION_SECONDS / 60)}m ${AVG_SESSION_SECONDS % 60}s`} />
                <Metric label="REPEAT RATE" value={`${(REPEAT_PLAY_RATE * 100).toFixed(0)}%`} />
              </div>
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={PLAYS_PER_DAY} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEE" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#888" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#888" }} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="plays" stroke={HYPE_GREEN_DEEP} strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Panel 2: Lead Generation */}
        <div className="dashboard-card" style={{ marginBottom: 24 }}>
          <PanelHeader icon={<Users size={16} />} title="Lead Generation by Territory" caveat="Email signups · exportable to distributor CRMs" />
          <div className="grid-2" style={{ marginTop: 16, gap: 24 }}>
            <div>
              <Metric label="TOTAL SIGNUPS" value={TOTAL_SIGNUPS.toLocaleString()} big />
              <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
                <Metric label="PLAY → SIGNUP" value={`${(PLAY_TO_SIGNUP_RATE * 100).toFixed(0)}%`} />
                <Metric label="OPT-IN RATE" value="74%" />
              </div>
              <div style={{ marginTop: 12, padding: 8, background: "#F0FFD0", fontSize: 12, color: HYPE_BLACK }}>
                <strong>Distributor view:</strong> each territory's leads are exportable to that distributor's CRM as a CSV or webhook.
              </div>
            </div>
            <div style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SIGNUPS_BY_TERRITORY} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEE" />
                  <XAxis dataKey="territory" tick={{ fontSize: 10, fill: "#888" }} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 11, fill: "#888" }} />
                  <Tooltip contentStyle={{ fontSize: 12 }} />
                  <Bar dataKey="signups" fill={HYPE_GREEN_DEEP} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Panel 3: Sales Attribution */}
        <div className="dashboard-card" style={{ marginBottom: 24 }}>
          <PanelHeader icon={<ShoppingCart size={16} />} title="Sales Attribution" caveat="Discount codes · linked to hype.com via UTM" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16, marginTop: 16 }}>
            <Metric label="CODES ISSUED" value={CODES_ISSUED.toLocaleString()} />
            <Metric label="CODES REDEEMED" value={CODES_REDEEMED.toLocaleString()} />
            <Metric label="REDEMPTION RATE" value={`${(REDEMPTION_RATE * 100).toFixed(0)}%`} />
            <Metric label="AVG BASKET" value={`£${AVG_BASKET_SIZE.toFixed(2)}`} />
            <Metric label="REVENUE ATTRIBUTED" value={`£${ATTRIBUTED_REVENUE.toLocaleString()}`} highlight />
          </div>
        </div>

        {/* Panel 4: Distributor Activations */}
        <div className="dashboard-card" style={{ marginBottom: 24 }}>
          <PanelHeader icon={<Target size={16} />} title="Distributor Activations" caveat="Live & scheduled campaigns by territory" />
          <div style={{ overflowX: "auto", marginTop: 12 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 720 }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${HYPE_BLACK}` }}>
                  <Th>Territory</Th><Th>Location</Th><Th>Partner</Th><Th>Campaign</Th>
                  <Th align="right">Plays</Th><Th align="right">Signups</Th><Th align="right">Claims</Th><Th>Status</Th>
                </tr>
              </thead>
              <tbody>
                {ACTIVE_ACTIVATIONS.map((a, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #EEE" }}>
                    <Td>{a.territory}</Td><Td>{a.location}</Td><Td>{a.partner}</Td>
                    <Td><span style={{ fontWeight: 700 }}>{a.campaign}</span></Td>
                    <Td align="right">{a.plays.toLocaleString()}</Td>
                    <Td align="right">{a.signups.toLocaleString()}</Td>
                    <Td align="right">{a.claims}</Td>
                    <Td>
                      <span style={{
                        padding: "2px 8px",
                        background: a.status === "Live" ? HYPE_GREEN : a.status === "Scheduled" ? "#FFD700" : "#CCC",
                        fontSize: 11, fontWeight: 700,
                      }}>{a.status.toUpperCase()}</span>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 12, padding: 8, background: "#F0FFD0", fontSize: 12, color: HYPE_BLACK }}>
            <strong>Distributor view:</strong> each row represents a turnkey activation a distributor can deploy in their territory — custom QR codes, regional leaderboards, retailer-linked prizes.
          </div>
        </div>

        {/* Panel 5: Audience Insights */}
        <div className="dashboard-card" style={{ marginBottom: 24 }}>
          <PanelHeader icon={<PieIcon size={16} />} title="Audience Insights" caveat="Anonymised player data · GDPR-compliant" />
          <div className="grid-3" style={{ marginTop: 16 }}>
            <DonutPanel title="Age Group" data={AUDIENCE_AGE} />
            <DonutPanel title="Gender" data={AUDIENCE_GENDER} />
            <DonutPanel title="Device" data={AUDIENCE_DEVICE} />
          </div>
          <div style={{ marginTop: 12, padding: 8, background: "#F0FFD0", fontSize: 12, color: HYPE_BLACK }}>
            <strong>Distributor view:</strong> demographic data for buyer meetings — distributors can walk into a Tesco regional and show the buyer the audience the brand reaches.
          </div>
        </div>

        {/* Panel 6: CPA / ROI */}
        <div className="dashboard-card" style={{ marginBottom: 24 }}>
          <PanelHeader icon={<TrendingUp size={16} />} title="Campaign ROI" caveat="Cost-per-acquisition · benchmark LTV applied" />
          <div className="grid-3" style={{ marginTop: 16 }}>
            <Metric label="EST. CPA" value={`£${ESTIMATED_CPA.toFixed(2)}`} sub="Cost per acquired customer" />
            <Metric label="BENCHMARK LTV" value={`£${BENCHMARK_LTV.toFixed(2)}`} sub="Industry average, FMCG energy" />
            <Metric label="IMPLIED ROI" value={`${IMPLIED_ROI}×`} highlight sub="LTV ÷ CPA" />
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: "#666", lineHeight: 1.6 }}>
            <strong>Method:</strong> CPA assumes £25,000 campaign investment over 12 months ÷ 7,800 acquired customers. LTV uses a £24 average customer lifetime spend benchmark for FMCG energy drinks. Real LTV would be calibrated against Hype's actual order history once integrated with hype.com order data.
          </div>
        </div>

        {/* Implementation reality footer */}
        <div style={{ background: HYPE_BLACK, color: "#FFF", padding: 20, marginTop: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <AlertTriangle size={16} color={HYPE_GREEN} />
            <span className="italic-saira" style={{ color: HYPE_GREEN, fontSize: 13, letterSpacing: "0.06em" }}>IMPLEMENTATION REALITY</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 8 }}>
            This dashboard represents the measurement layer that would be built alongside the live campaign. All figures are illustrative.
          </p>
          <p style={{ fontSize: 13, color: "#CCC", lineHeight: 1.6 }}>
            Real implementation requires: Supabase backend (player data, scores, leads), authenticated API for score validation,
            Resend or similar for transactional email, GA4 / Mixpanel integration, GDPR-compliant data handling,
            age-gating per UK regulation, and approximately 6–8 weeks of focused development on top of the existing game.
          </p>
        </div>
      </div>
    </div>
  );
}

function PanelHeader({ icon, title, caveat }: { icon: React.ReactNode; title: string; caveat: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: HYPE_GREEN_DEEP }}>{icon}</span>
        <span className="dashboard-card-title">{title}</span>
      </div>
      <span className="illustrative-tag">{caveat}</span>
    </div>
  );
}

function Metric({ label, value, sub, big, highlight }: { label: string; value: string; sub?: string; big?: boolean; highlight?: boolean }) {
  return (
    <div>
      <div className="metric-label">{label}</div>
      <div style={{
        fontFamily: "Russo One, sans-serif", fontStyle: "italic",
        fontSize: big ? 48 : 32,
        color: highlight ? HYPE_GREEN_DEEP : HYPE_BLACK,
        lineHeight: 1, letterSpacing: "-0.02em", marginTop: 4,
      }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: "#888", marginTop: 4, fontStyle: "italic" }}>{sub}</div>}
    </div>
  );
}

function DonutPanel({ title, data }: { title: string; data: { name: string; value: number }[] }) {
  return (
    <div>
      <div className="metric-label" style={{ marginBottom: 8 }}>{title}</div>
      <div style={{ height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={2}>
              {data.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
            </Pie>
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Th({ children, align }: { children: React.ReactNode; align?: "left" | "right" }) {
  return (
    <th style={{
      padding: "8px 10px", textAlign: align ?? "left",
      fontSize: 11, color: "#666", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700,
    }}>{children}</th>
  );
}

function Td({ children, align }: { children: React.ReactNode; align?: "left" | "right" }) {
  return (
    <td style={{ padding: "10px", textAlign: align ?? "left", fontSize: 13, color: HYPE_BLACK }}>
      {children}
    </td>
  );
}
