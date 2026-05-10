import { useEffect, useState } from "react";
import {
  collection, query, orderBy, onSnapshot,
  updateDoc, deleteDoc, doc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { userDoc } = useAuth();
  const [users, setUsers]           = useState([]);
  const [jobs, setJobs]             = useState([]);
  const [applications, setApps]     = useState([]);
  const [tab, setTab]               = useState("overview");
  const [toast, setToast]           = useState(null);
  const [userSearch, setUserSearch] = useState("");
  const [jobSearch, setJobSearch]   = useState("");

  useEffect(() => {
    const u = onSnapshot(collection(db, "users"), (s) => {
      const d = s.docs.map((x) => ({ id: x.id, ...x.data() }));
      d.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setUsers(d);
    });
    const j = onSnapshot(collection(db, "jobs"), (s) => {
      const d = s.docs.map((x) => ({ id: x.id, ...x.data() }));
      d.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setJobs(d);
    });
    const a = onSnapshot(collection(db, "applications"), (s) => {
      const d = s.docs.map((x) => ({ id: x.id, ...x.data() }));
      d.sort((a, b) => (b.appliedAt?.seconds || 0) - (a.appliedAt?.seconds || 0));
      setApps(d);
    });
    return () => { u(); j(); a(); };
  }, []);

  async function toggleJob(job) {
    await updateDoc(doc(db, "jobs", job.id), { status: job.status === "open" ? "closed" : "open" });
    notify(`Job ${job.status === "open" ? "closed" : "reopened"}.`, "warn");
  }

  async function removeJob(id) {
    if (!window.confirm("Permanently delete this job?")) return;
    await deleteDoc(doc(db, "jobs", id));
    notify("Job deleted.", "warn");
  }

  function notify(msg, type) {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  /* ── computed stats ── */
  const workerCount   = users.filter((u) => u.role === "worker").length;
  const employerCount = users.filter((u) => u.role === "employer").length;
  const openJobs      = jobs.filter((j) => j.status === "open").length;
  const closedJobs    = jobs.filter((j) => j.status === "closed").length;
  const pending       = applications.filter((a) => a.status === "pending").length;
  const accepted      = applications.filter((a) => a.status === "accepted").length;
  const rejected      = applications.filter((a) => a.status === "rejected").length;

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email?.toLowerCase().includes(userSearch.toLowerCase())
  );
  const filteredJobs = jobs.filter(
    (j) =>
      j.title?.toLowerCase().includes(jobSearch.toLowerCase()) ||
      j.companyName?.toLowerCase().includes(jobSearch.toLowerCase())
  );

  /* ── per-employer breakdown ── */
  const employerStats = users
    .filter((u) => u.role === "employer")
    .map((emp) => ({
      ...emp,
      jobCount: jobs.filter((j) => j.employerId === emp.uid).length,
      appCount: applications.filter((a) => a.employerId === emp.uid).length,
    }))
    .sort((a, b) => b.jobCount - a.jobCount);

  return (
    <div style={S.root}>
      <style>{css}</style>

      {toast && (
        <div style={{ ...S.toast, ...(S[`t_${toast.type}`] || {}) }}>
          {toast.type === "success" ? "✓" : "⚠"} {toast.msg}
        </div>
      )}

      {/* Header */}
      <div style={S.header}>
        <div>
          <h1 style={S.greeting}>Admin Console 🛡</h1>
          <p style={S.sub}>Real-time platform overview — {users.length} users, {jobs.length} jobs, {applications.length} applications</p>
        </div>
        <div style={S.liveIndicator}>
          <span style={S.liveDot} />
          <span style={S.liveText}>Live</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={S.tabs}>
        {[
          { key: "overview",      label: "Overview" },
          { key: "users",         label: "Users",        count: users.length },
          { key: "jobs",          label: "Jobs",         count: jobs.length },
          { key: "applications",  label: "Applications", count: applications.length },
          { key: "employers",     label: "Employers",    count: employerCount },
        ].map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            style={{ ...S.tab, ...(tab === t.key ? S.tabActive : {}) }}>
            {t.label}
            {t.count !== undefined && (
              <span style={{ ...S.tabBadge, ...(tab === t.key ? S.tabBadgeActive : {}) }}>{t.count}</span>
            )}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {tab === "overview" && (
        <div>
          {/* Stat grid */}
          <div style={S.statGrid}>
            <StatCard label="Total users"    value={users.length}        icon="👤" color="#6366f1" />
            <StatCard label="Workers"        value={workerCount}         icon="👷" color="#10b981" />
            <StatCard label="Employers"      value={employerCount}       icon="🏢" color="#f59e0b" />
            <StatCard label="Open jobs"      value={openJobs}            icon="📋" color="#3b82f6" />
            <StatCard label="Closed jobs"    value={closedJobs}          icon="🔒" color="#6b7280" />
            <StatCard label="Applications"   value={applications.length} icon="📝" color="#8b5cf6" />
            <StatCard label="Pending"        value={pending}             icon="⏳" color="#f59e0b" />
            <StatCard label="Accepted"       value={accepted}            icon="✅" color="#10b981" />
          </div>

          {/* Application funnel */}
          <div style={S.funnelCard}>
            <h3 style={S.cardTitle}>Application funnel</h3>
            <div style={S.funnelBars}>
              {[
                { label: "Total",    value: applications.length, color: "#6366f1" },
                { label: "Pending",  value: pending,             color: "#f59e0b" },
                { label: "Reviewing",value: applications.filter((a) => a.status === "reviewing").length, color: "#818cf8" },
                { label: "Accepted", value: accepted,            color: "#10b981" },
                { label: "Rejected", value: rejected,            color: "#ef4444" },
              ].map((b) => {
                const pct = applications.length ? Math.round((b.value / applications.length) * 100) : 0;
                return (
                  <div key={b.label} style={S.funnelRow}>
                    <span style={S.funnelLabel}>{b.label}</span>
                    <div style={S.funnelTrack}>
                      <div style={{ ...S.funnelFill, width: `${pct}%`, background: b.color }} />
                    </div>
                    <span style={{ ...S.funnelVal, color: b.color }}>{b.value}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent signups & recent apps */}
          <div style={S.twoCol}>
            <div style={S.miniCard}>
              <h3 style={S.cardTitle}>Recent signups</h3>
              {users.slice(0, 6).map((u) => (
                <div key={u.id} style={S.miniRow}>
                  <div style={{ ...S.miniAvatar, background: ROLE_COLOR[u.role] + "20", color: ROLE_COLOR[u.role] }}>
                    {u.name?.[0]?.toUpperCase() || "?"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={S.miniName}>{u.name}</p>
                    <p style={S.miniSub}>{u.email}</p>
                  </div>
                  <span style={{ ...S.roleChip, color: ROLE_COLOR[u.role], background: ROLE_COLOR[u.role] + "18", border: `1px solid ${ROLE_COLOR[u.role]}35` }}>{u.role}</span>
                </div>
              ))}
            </div>
            <div style={S.miniCard}>
              <h3 style={S.cardTitle}>Recent applications</h3>
              {applications.slice(0, 6).map((a) => {
                const sc = STATUS_COLORS[a.status] || STATUS_COLORS.pending;
                return (
                  <div key={a.id} style={S.miniRow}>
                    <div style={S.miniAvatar}>{a.workerName?.[0]?.toUpperCase() || "?"}</div>
                    <div style={{ flex: 1 }}>
                      <p style={S.miniName}>{a.workerName}</p>
                      <p style={S.miniSub}>{a.jobTitle}</p>
                    </div>
                    <span style={{ ...S.statusChip, color: sc.color, background: sc.bg, border: `1px solid ${sc.border}` }}>{a.status}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── USERS ── */}
      {tab === "users" && (
        <div>
          <div style={S.tableSearch}>
            <SearchInput value={userSearch} onChange={setUserSearch} placeholder="Search users by name or email…" />
          </div>
          <div style={S.tableWrap}>
            <table style={S.table}>
              <thead>
                <tr style={S.thead}>
                  <Th>Name</Th><Th>Email</Th><Th>Role</Th><Th>Joined</Th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id} style={S.tr} className="tr-hover">
                    <td style={S.tdName}>{u.name}</td>
                    <td style={S.tdMuted}>{u.email}</td>
                    <td>
                      <span style={{ ...S.roleChip, color: ROLE_COLOR[u.role], background: ROLE_COLOR[u.role] + "18", border: `1px solid ${ROLE_COLOR[u.role]}35` }}>{u.role}</span>
                    </td>
                    <td style={S.tdMuted}>{u.createdAt?.seconds ? new Date(u.createdAt.seconds * 1000).toLocaleDateString() : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── JOBS ── */}
      {tab === "jobs" && (
        <div>
          <div style={S.tableSearch}>
            <SearchInput value={jobSearch} onChange={setJobSearch} placeholder="Search jobs by title or company…" />
          </div>
          <div style={S.tableWrap}>
            <table style={S.table}>
              <thead>
                <tr style={S.thead}>
                  <Th>Title</Th><Th>Company</Th><Th>Location</Th><Th>Type</Th><Th>Status</Th><Th>Posted</Th><Th>Actions</Th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((j) => (
                  <tr key={j.id} style={S.tr} className="tr-hover">
                    <td style={S.tdName}>{j.title}</td>
                    <td style={S.tdMuted}>{j.companyName}</td>
                    <td style={S.tdMuted}>{j.location}</td>
                    <td style={S.tdMuted}>{j.type}</td>
                    <td>
                      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, letterSpacing:"0.06em", textTransform:"uppercase", padding:"3px 9px", borderRadius:100, ...(j.status === "open" ? { background:"rgba(16,185,129,0.12)", color:"#34d399", border:"1px solid rgba(16,185,129,0.25)" } : { background:"rgba(100,100,100,0.12)", color:"#888", border:"1px solid rgba(100,100,100,0.2)" }) }}>
                        {j.status}
                      </span>
                    </td>
                    <td style={S.tdMuted}>{j.createdAt?.seconds ? new Date(j.createdAt.seconds * 1000).toLocaleDateString() : "—"}</td>
                    <td>
                      <div style={{ display:"flex", gap:6 }}>
                        <button style={S.ghostBtn} onClick={() => toggleJob(j)}>{j.status === "open" ? "Close" : "Open"}</button>
                        <button style={S.dangerBtn} onClick={() => removeJob(j.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── APPLICATIONS ── */}
      {tab === "applications" && (
        <div style={S.tableWrap}>
          <table style={S.table}>
            <thead>
              <tr style={S.thead}>
                <Th>Applicant</Th><Th>Job</Th><Th>Company</Th><Th>Status</Th><Th>Applied</Th>
              </tr>
            </thead>
            <tbody>
              {applications.map((a) => {
                const sc = STATUS_COLORS[a.status] || STATUS_COLORS.pending;
                return (
                  <tr key={a.id} style={S.tr} className="tr-hover">
                    <td>
                      <p style={{ ...S.tdName, margin:"0 0 2px" }}>{a.workerName}</p>
                      <p style={{ ...S.tdMuted, margin:0, fontSize:12 }}>{a.workerEmail}</p>
                    </td>
                    <td style={S.tdName}>{a.jobTitle}</td>
                    <td style={S.tdMuted}>{a.companyName}</td>
                    <td>
                      <span style={{ ...S.statusChip, color:sc.color, background:sc.bg, border:`1px solid ${sc.border}` }}>{a.status}</span>
                    </td>
                    <td style={S.tdMuted}>{a.appliedAt?.seconds ? new Date(a.appliedAt.seconds * 1000).toLocaleDateString() : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ── EMPLOYERS ── */}
      {tab === "employers" && (
        <div style={S.tableWrap}>
          <table style={S.table}>
            <thead>
              <tr style={S.thead}>
                <Th>Company / Name</Th><Th>Email</Th><Th>Jobs posted</Th><Th>Total applicants</Th><Th>Joined</Th>
              </tr>
            </thead>
            <tbody>
              {employerStats.map((emp) => (
                <tr key={emp.id} style={S.tr} className="tr-hover">
                  <td style={S.tdName}>{emp.name}</td>
                  <td style={S.tdMuted}>{emp.email}</td>
                  <td>
                    <span style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:700, color:"#6366f1" }}>{emp.jobCount}</span>
                  </td>
                  <td>
                    <span style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:700, color:"#10b981" }}>{emp.appCount}</span>
                  </td>
                  <td style={S.tdMuted}>{emp.createdAt?.seconds ? new Date(emp.createdAt.seconds * 1000).toLocaleDateString() : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ── helpers ── */
const ROLE_COLOR   = { worker: "#10b981", employer: "#6366f1", admin: "#f59e0b" };
const STATUS_COLORS = {
  pending:   { color: "#f59e0b", bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.25)"  },
  accepted:  { color: "#10b981", bg: "rgba(16,185,129,0.1)",  border: "rgba(16,185,129,0.25)"  },
  rejected:  { color: "#ef4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.25)"   },
  reviewing: { color: "#6366f1", bg: "rgba(99,102,241,0.1)",  border: "rgba(99,102,241,0.25)"  },
};

function StatCard({ label, value, icon, color }) {
  return (
    <div style={{ background:"#0f0f18", border:`1px solid ${color}18`, borderRadius:16, padding:"1.1rem", display:"flex", alignItems:"center", gap:14 }} className="card-hover">
      <div style={{ width:44, height:44, borderRadius:12, background:color+"14", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{icon}</div>
      <div>
        <p style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:700, color, margin:"0 0 2px", lineHeight:1 }}>{value}</p>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(255,255,255,0.35)", margin:0 }}>{label}</p>
      </div>
    </div>
  );
}

function Th({ children }) {
  return <th style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.35)", letterSpacing:"0.07em", textTransform:"uppercase", textAlign:"left", padding:"12px 16px" }}>{children}</th>;
}

function SearchInput({ value, onChange, placeholder }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:12, padding:"0 14px", maxWidth:400 }}>
      <svg width="14" height="14" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink:0 }}>
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
      <input style={{ background:"none", border:"none", color:"#fff", fontFamily:"'DM Sans',sans-serif", fontSize:14, padding:"11px 0", flex:1, outline:"none" }}
        placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

const S = {
  root: { maxWidth:1280, margin:"0 auto", padding:"2.5rem 1.5rem" },
  toast: { position:"fixed", top:72, right:24, zIndex:9999, padding:"11px 18px", borderRadius:12, fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:500, display:"flex", alignItems:"center", gap:8, boxShadow:"0 8px 24px rgba(0,0,0,0.5)" },
  t_success: { background:"#052e16", border:"1px solid #16a34a", color:"#4ade80" },
  t_warn:    { background:"#261900", border:"1px solid #d97706", color:"#fbbf24" },

  header: { display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"2rem", gap:"1rem" },
  greeting: { fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:700, color:"#fff", margin:"0 0 8px" },
  sub: { fontFamily:"'DM Sans',sans-serif", fontSize:15, color:"rgba(255,255,255,0.38)", margin:0 },
  liveIndicator: { display:"flex", alignItems:"center", gap:8, background:"rgba(16,185,129,0.08)", border:"1px solid rgba(16,185,129,0.2)", borderRadius:100, padding:"8px 16px" },
  liveDot: { width:8, height:8, borderRadius:"50%", background:"#10b981", boxShadow:"0 0 0 3px rgba(16,185,129,0.2)", animation:"pulse 2s ease infinite" },
  liveText: { fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, color:"#34d399" },

  tabs: { display:"flex", gap:2, marginBottom:"1.75rem", borderBottom:"1px solid rgba(255,255,255,0.07)", overflowX:"auto" },
  tab: { background:"none", border:"none", color:"rgba(255,255,255,0.4)", fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:500, padding:"10px 18px", cursor:"pointer", borderBottom:"2px solid transparent", marginBottom:-1, display:"flex", alignItems:"center", gap:8, transition:"color 0.15s", whiteSpace:"nowrap" },
  tabActive: { color:"#fff", borderBottomColor:"#6366f1" },
  tabBadge: { background:"rgba(255,255,255,0.08)", color:"rgba(255,255,255,0.4)", borderRadius:100, fontSize:11, padding:"2px 7px" },
  tabBadgeActive: { background:"rgba(99,102,241,0.25)", color:"#a5b4fc" },

  statGrid: { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(190px, 1fr))", gap:12, marginBottom:"1.5rem" },

  funnelCard: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.07)", borderRadius:18, padding:"1.5rem", marginBottom:"1.5rem" },
  cardTitle: { fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:600, color:"rgba(255,255,255,0.5)", textTransform:"uppercase", letterSpacing:"0.07em", margin:"0 0 1.25rem" },
  funnelBars: { display:"flex", flexDirection:"column", gap:12 },
  funnelRow: { display:"flex", alignItems:"center", gap:14 },
  funnelLabel: { fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.5)", width:80, flexShrink:0 },
  funnelTrack: { flex:1, height:8, background:"rgba(255,255,255,0.05)", borderRadius:100, overflow:"hidden" },
  funnelFill: { height:"100%", borderRadius:100, transition:"width 0.6s ease" },
  funnelVal: { fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:700, width:36, textAlign:"right", flexShrink:0 },

  twoCol: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 },
  miniCard: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.07)", borderRadius:18, padding:"1.25rem" },
  miniRow: { display:"flex", alignItems:"center", gap:12, padding:"9px 0", borderBottom:"1px solid rgba(255,255,255,0.04)" },
  miniAvatar: { width:34, height:34, borderRadius:"50%", background:"rgba(99,102,241,0.15)", color:"#818cf8", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:14, fontWeight:700, flexShrink:0 },
  miniName: { fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:500, color:"rgba(255,255,255,0.8)", margin:"0 0 2px" },
  miniSub:  { fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(255,255,255,0.28)", margin:0 },

  roleChip: { fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, letterSpacing:"0.06em", textTransform:"uppercase", padding:"3px 9px", borderRadius:100 },
  statusChip: { fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, letterSpacing:"0.04em", textTransform:"capitalize", padding:"4px 10px", borderRadius:100, whiteSpace:"nowrap" },

  tableSearch: { marginBottom:"1rem" },
  tableWrap: { borderRadius:18, border:"1px solid rgba(255,255,255,0.07)", overflow:"auto" },
  table: { width:"100%", borderCollapse:"collapse", fontFamily:"'DM Sans',sans-serif" },
  thead: { background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.07)" },
  tr: { borderBottom:"1px solid rgba(255,255,255,0.04)" },
  tdName: { fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"rgba(255,255,255,0.85)", fontWeight:500, padding:"13px 16px" },
  tdMuted: { fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.35)", padding:"13px 16px" },
  ghostBtn: { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, color:"rgba(255,255,255,0.7)", fontFamily:"'DM Sans',sans-serif", fontSize:12, padding:"6px 12px", cursor:"pointer" },
  dangerBtn: { background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:8, color:"#f87171", fontFamily:"'DM Sans',sans-serif", fontSize:12, padding:"6px 12px", cursor:"pointer" },
};

const css = `
  @keyframes pulse { 0%,100%{box-shadow:0 0 0 3px rgba(16,185,129,0.2)} 50%{box-shadow:0 0 0 6px rgba(16,185,129,0.08)} }
  .card-hover { transition: border-color 0.2s, box-shadow 0.2s; }
  .card-hover:hover { border-color: rgba(255,255,255,0.12) !important; box-shadow: 0 4px 16px rgba(0,0,0,0.2) !important; }
  .tr-hover { transition: background 0.1s; }
  .tr-hover:hover { background: rgba(255,255,255,0.02); }
  input::placeholder { color: rgba(255,255,255,0.2) !important; }
  @media (max-width: 768px) { .twoCol { grid-template-columns: 1fr !important; } }
`;