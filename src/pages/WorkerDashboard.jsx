import { useEffect, useState } from "react";
import {
  collection, query, where, onSnapshot,
  addDoc, updateDoc, doc, serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

/* ── AI job match score (client-side, no API needed) ──────────────────────
   Computes a 0–100 match score between a worker's profile and a job.
   Uses: skills overlap, job type preference, location match.
   This runs purely in the browser — no backend call required.
──────────────────────────────────────────────────────────────────────────── */
function computeMatchScore(job, profile) {
  if (!profile) return null;
  let score = 40; // base
  const jobText = `${job.title} ${job.description} ${job.skills || ""}`.toLowerCase();
  const profileSkills = (profile.skills || "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  const profileTitle  = (profile.title || "").toLowerCase();

  // Skills overlap (+5 each, max +35)
  const matched = profileSkills.filter((sk) => jobText.includes(sk));
  score += Math.min(matched.length * 7, 35);

  // Title match (+15)
  if (profileTitle && jobText.includes(profileTitle.split(" ")[0])) score += 15;

  // Type preference (+10)
  if (profile.preferredType && job.type === profile.preferredType) score += 10;

  return Math.min(score, 100);
}

function trustScore(applications) {
  if (applications.length === 0) return 0;
  const accepted  = applications.filter((a) => a.status === "accepted").length;
  const completed = applications.filter((a) => a.status !== "pending").length;
  if (completed === 0) return 20;
  const rate = accepted / completed;
  return Math.min(Math.round(20 + rate * 70 + Math.min(applications.length * 2, 10)), 100);
}

function trustLabel(score) {
  if (score >= 80) return { text: "Trusted",    color: "#10b981" };
  if (score >= 50) return { text: "Growing",    color: "#6366f1" };
  if (score >= 20) return { text: "New",        color: "#f59e0b" };
  return               { text: "Getting started", color: "#6b7280" };
}

export default function WorkerDashboard() {
  const { user, userDoc } = useAuth();
  const [jobs, setJobs]             = useState([]);
  const [applications, setApps]     = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [applying, setApplying]     = useState(null);
  const [tab, setTab]               = useState("browse");
  const [searchTerm, setSearch]     = useState("");
  const [toast, setToast]           = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [profile, setProfile]       = useState({ skills: "", title: "", preferredType: "" });
  const [savingProfile, setSavingProfile] = useState(false);
  const [sortByMatch, setSortByMatch] = useState(false);

  /* ── Realtime: open jobs ── */
  useEffect(() => {
    const q = query(collection(db, "jobs"), where("status", "==", "open"));
    return onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      data.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setJobs(data);
      setLoadingJobs(false);
    }, (err) => { console.error(err); setLoadingJobs(false); });
  }, []);

  /* ── Realtime: my applications ── */
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "applications"), where("workerId", "==", user.uid));
    return onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      data.sort((a, b) => (b.appliedAt?.seconds || 0) - (a.appliedAt?.seconds || 0));
      setApps(data);
    });
  }, [user]);

  /* ── Load saved profile from Firestore ── */
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "users"), where("uid", "==", user.uid));
    return onSnapshot(q, (snap) => {
      if (!snap.empty) {
        const data = snap.docs[0].data();
        if (data.workerProfile) setProfile(data.workerProfile);
      }
    });
  }, [user]);

  async function applyToJob(job) {
    if (applying) return;
    if (applications.find((a) => a.jobId === job.id)) {
      notify("Already applied to this job", "warn"); return;
    }
    setApplying(job.id);
    try {
      await addDoc(collection(db, "applications"), {
        jobId:       job.id,
        jobTitle:    job.title,
        employerId:  job.employerId,
        companyName: job.companyName,
        workerId:    user.uid,
        workerName:  userDoc.name,
        workerEmail: userDoc.email,
        status:      "pending",
        appliedAt:   serverTimestamp(),
      });
      notify(`Applied to "${job.title}"`, "success");
    } catch (err) {
      console.error(err);
      notify("Failed to apply. Try again.", "error");
    } finally {
      setApplying(null);
    }
  }

  async function saveProfile() {
    setSavingProfile(true);
    try {
      const q = query(collection(db, "users"), where("uid", "==", user.uid));
      const snap = await new Promise((res) => {
        const unsub = onSnapshot(q, (s) => { unsub(); res(s); });
      });
      if (!snap.empty) {
        await updateDoc(doc(db, "users", snap.docs[0].id), { workerProfile: profile });
        notify("Profile saved!", "success");
        setShowProfile(false);
      }
    } catch (err) {
      console.error(err);
      notify("Failed to save profile.", "error");
    } finally {
      setSavingProfile(false);
    }
  }

  function notify(msg, type) {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  const hasProfile = profile.skills || profile.title;
  const ts         = trustScore(applications);
  const tl         = trustLabel(ts);

  let filtered = jobs.filter(
    (j) =>
      j.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (sortByMatch && hasProfile) {
    filtered = [...filtered].sort(
      (a, b) => (computeMatchScore(b, profile) || 0) - (computeMatchScore(a, profile) || 0)
    );
  }

  const acceptedCount = applications.filter((a) => a.status === "accepted").length;

  const STATUS_COLORS = {
    pending:   { color: "#f59e0b", bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.25)"  },
    accepted:  { color: "#10b981", bg: "rgba(16,185,129,0.1)",  border: "rgba(16,185,129,0.25)"  },
    rejected:  { color: "#ef4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.25)"   },
    reviewing: { color: "#6366f1", bg: "rgba(99,102,241,0.1)",  border: "rgba(99,102,241,0.25)"  },
  };

  return (
    <div style={S.root}>
      <style>{css}</style>

      {toast && (
        <div style={{ ...S.toast, ...(S[`t_${toast.type}`] || {}) }}>
          {toast.type === "success" ? "✓" : toast.type === "error" ? "✕" : "⚠"} {toast.msg}
        </div>
      )}

      {/* ── Header ── */}
      <div style={S.header}>
        <div>
          <h1 style={S.greeting}>Good to see you, {userDoc?.name?.split(" ")[0]} 👋</h1>
          <p style={S.sub}>
            {loadingJobs ? "Finding open roles…" : `${jobs.length} open position${jobs.length !== 1 ? "s" : ""} available`}
          </p>
        </div>
        <div style={S.headerRight}>
          {/* Trust score */}
          <div style={S.trustCard}>
            <div style={S.trustRing}>
              <svg width="48" height="48" viewBox="0 0 48 48" style={{ transform:"rotate(-90deg)" }}>
                <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                <circle cx="24" cy="24" r="20" fill="none" stroke={tl.color} strokeWidth="4"
                  strokeDasharray={`${(ts / 100) * 125.6} 125.6`} strokeLinecap="round" />
              </svg>
              <span style={{ ...S.trustNum, color: tl.color }}>{ts}</span>
            </div>
            <div>
              <p style={S.trustLabel}>Trust score</p>
              <p style={{ ...S.trustStatus, color: tl.color }}>{tl.text}</p>
            </div>
          </div>
          {/* Stats */}
          <Pill label="Applied"  value={applications.length} />
          <Pill label="Accepted" value={acceptedCount} accent="#10b981" />
          {/* Profile btn */}
          <button style={S.profileBtn} onClick={() => setShowProfile((v) => !v)}>
            {showProfile ? "✕ Close" : "✏ My profile"}
          </button>
        </div>
      </div>

      {/* ── Profile editor ── */}
      {showProfile && (
        <div style={S.profileCard} className="fade-in">
          <h3 style={S.profileTitle}>Your worker profile <span style={S.aiTag}>⚡ Powers AI matching</span></h3>
          <p style={S.profileDesc}>Fill this in to get AI-powered match scores on every job.</p>
          <div style={S.profileForm}>
            <div style={S.fieldGroup}>
              <label style={S.label}>Current / desired job title</label>
              <input style={S.input} placeholder="e.g. Frontend Developer" value={profile.title}
                onChange={(e) => setProfile((p) => ({ ...p, title: e.target.value }))} />
            </div>
            <div style={S.fieldGroup}>
              <label style={S.label}>Your skills (comma separated)</label>
              <input style={S.input} placeholder="e.g. React, TypeScript, Node.js, SQL"
                value={profile.skills}
                onChange={(e) => setProfile((p) => ({ ...p, skills: e.target.value }))} />
            </div>
            <div style={S.fieldGroup}>
              <label style={S.label}>Preferred job type</label>
              <select style={S.input} value={profile.preferredType}
                onChange={(e) => setProfile((p) => ({ ...p, preferredType: e.target.value }))}>
                <option value="">Any</option>
                {["Full-time", "Part-time", "Contract", "Freelance", "Internship"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <button style={S.primaryBtn} onClick={saveProfile} disabled={savingProfile}>
              {savingProfile ? <Spin /> : "Save profile →"}
            </button>
          </div>
        </div>
      )}

      {/* ── Tabs ── */}
      <div style={S.tabs}>
        <TabBtn active={tab === "browse"} onClick={() => setTab("browse")} count={jobs.length}>Browse jobs</TabBtn>
        <TabBtn active={tab === "applied"} onClick={() => setTab("applied")} count={applications.length}>My applications</TabBtn>
      </div>

      {/* ── Browse tab ── */}
      {tab === "browse" && (
        <>
          <div style={S.controls}>
            <div style={S.searchBox}>
              <svg width="15" height="15" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink:0 }}>
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input style={S.searchInput} placeholder="Search by title, company, or location…"
                value={searchTerm} onChange={(e) => setSearch(e.target.value)} />
              {searchTerm && <button style={S.clearBtn} onClick={() => setSearch("")}>✕</button>}
            </div>
            {hasProfile && (
              <button
                style={{ ...S.matchToggle, ...(sortByMatch ? S.matchToggleActive : {}) }}
                onClick={() => setSortByMatch((v) => !v)}
              >
                ⚡ {sortByMatch ? "Sorted by match" : "Sort by AI match"}
              </button>
            )}
          </div>

          {!hasProfile && (
            <div style={S.profileNudge} onClick={() => setShowProfile(true)}>
              <span>⚡</span>
              <span>Set up your profile to unlock <strong>AI job match scores</strong> — see how well each role fits you</span>
              <span style={S.nudgeArrow}>→</span>
            </div>
          )}

          {loadingJobs ? (
            <div style={S.grid}>
              {[1,2,3,4,5,6].map((i) => <div key={i} style={S.skeleton} className="shimmer" />)}
            </div>
          ) : filtered.length === 0 ? (
            <Empty icon={searchTerm ? "🔍" : "📭"}
              title={searchTerm ? "No jobs match your search" : "No open jobs yet"}
              sub={searchTerm ? "Try different keywords" : "New jobs will appear here in real time"} />
          ) : (
            <div style={S.grid}>
              {filtered.map((job) => {
                const applied  = applications.some((a) => a.jobId === job.id);
                const busy     = applying === job.id;
                const score    = hasProfile ? computeMatchScore(job, profile) : null;

                return (
                  <div key={job.id} style={S.card} className="card-hover">
                    {/* Match score badge */}
                    {score !== null && (
                      <div style={{
                        ...S.matchBadge,
                        background: score >= 70 ? "rgba(16,185,129,0.1)" : score >= 45 ? "rgba(99,102,241,0.1)" : "rgba(255,255,255,0.05)",
                        border: `1px solid ${score >= 70 ? "rgba(16,185,129,0.3)" : score >= 45 ? "rgba(99,102,241,0.3)" : "rgba(255,255,255,0.08)"}`,
                        color: score >= 70 ? "#34d399" : score >= 45 ? "#a5b4fc" : "rgba(255,255,255,0.35)",
                      }}>
                        ⚡ {score}% match
                      </div>
                    )}

                    {/* Card head */}
                    <div style={S.cardHead}>
                      <div style={S.logo}>{job.companyName?.[0]?.toUpperCase() || "?"}</div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <h3 style={S.jobTitle}>{job.title}</h3>
                        <p style={S.jobCo}>{job.companyName}</p>
                      </div>
                      {applied && <span style={S.appliedPill}>✓ Applied</span>}
                    </div>

                    {/* Tags */}
                    <div style={S.tags}>
                      {job.location && <Tag>📍 {job.location}</Tag>}
                      {job.type     && <Tag>💼 {job.type}</Tag>}
                      {job.salary   && <Tag green>💰 {job.salary}</Tag>}
                    </div>

                    {/* Skills */}
                    {job.skills && (
                      <div style={S.skillRow}>
                        {job.skills.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 5).map((sk) => {
                          const matched = profile.skills?.toLowerCase().includes(sk.toLowerCase());
                          return (
                            <span key={sk} style={{ ...S.skillChip, ...(matched ? S.skillMatched : {}) }}>
                              {matched ? "✓ " : ""}{sk}
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {/* Description */}
                    {job.description && (
                      <p style={S.desc}>
                        {job.description.length > 200 ? job.description.slice(0, 200) + "…" : job.description}
                      </p>
                    )}

                    {/* Footer */}
                    <div style={S.cardFoot}>
                      <span style={S.age}>{job.createdAt?.seconds ? timeAgo(new Date(job.createdAt.seconds * 1000)) : "Just posted"}</span>
                      <button
                        style={applied ? S.btnApplied : S.btnApply}
                        onClick={() => !applied && applyToJob(job)}
                        disabled={applied || busy}
                      >
                        {busy ? <Spin /> : applied ? "✓ Applied" : "Apply now →"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* ── Applications tab ── */}
      {tab === "applied" && (
        <>
          {applications.length === 0 ? (
            <Empty icon="📋" title="No applications yet" sub="Browse open jobs and apply — they'll appear here instantly" />
          ) : (
            <div style={S.appList}>
              {applications.map((app) => {
                const sc = STATUS_COLORS[app.status] || STATUS_COLORS.pending;
                return (
                  <div key={app.id} style={S.appCard} className="app-hover">
                    <div style={{ ...S.appBar, background: sc.color }} />
                    <div style={{ ...S.logo, width:44, height:44, fontSize:18 }}>
                      {app.companyName?.[0]?.toUpperCase() || "?"}
                    </div>
                    <div style={{ flex:1 }}>
                      <p style={S.appTitle}>{app.jobTitle}</p>
                      <p style={S.appCo}>{app.companyName}</p>
                      <p style={S.appDate}>Applied {app.appliedAt?.seconds ? timeAgo(new Date(app.appliedAt.seconds * 1000)) : "recently"}</p>
                    </div>
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:6 }}>
                      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:600, letterSpacing:"0.04em", textTransform:"capitalize", padding:"5px 13px", borderRadius:100, color:sc.color, background:sc.bg, border:`1px solid ${sc.border}`, whiteSpace:"nowrap" }}>
                        {app.status}
                      </span>
                      {app.status === "accepted" && (
                        <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#34d399" }}>🎉 Congratulations!</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ── Sub-components ── */
function Pill({ label, value, accent }) {
  return (
    <div style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${accent?accent+"30":"rgba(255,255,255,0.08)"}`, borderRadius:14, padding:"13px 20px", textAlign:"center", minWidth:86 }}>
      <span style={{ display:"block", fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:700, color:accent||"#fff" }}>{value}</span>
      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.35)", textTransform:"uppercase", letterSpacing:"0.05em" }}>{label}</span>
    </div>
  );
}

function TabBtn({ children, active, onClick, count }) {
  return (
    <button onClick={onClick} style={{ background:"none", border:"none", color:active?"#fff":"rgba(255,255,255,0.4)", fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:500, padding:"10px 18px", cursor:"pointer", borderBottom:active?"2px solid #6366f1":"2px solid transparent", marginBottom:-1, display:"flex", alignItems:"center", gap:8, transition:"color 0.15s" }}>
      {children}
      <span style={{ background:active?"rgba(99,102,241,0.25)":"rgba(255,255,255,0.08)", color:active?"#a5b4fc":"rgba(255,255,255,0.4)", borderRadius:100, fontSize:11, padding:"2px 7px" }}>{count}</span>
    </button>
  );
}

function Tag({ children, green }) {
  return (
    <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:green?"#34d399":"rgba(255,255,255,0.45)", background:green?"rgba(52,211,153,0.08)":"rgba(255,255,255,0.05)", border:`1px solid ${green?"rgba(52,211,153,0.2)":"rgba(255,255,255,0.07)"}`, borderRadius:100, padding:"4px 11px" }}>
      {children}
    </span>
  );
}

function Empty({ icon, title, sub }) {
  return (
    <div style={{ textAlign:"center", padding:"5rem 2rem" }}>
      <p style={{ fontSize:44, margin:"0 0 14px" }}>{icon}</p>
      <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:17, fontWeight:600, color:"rgba(255,255,255,0.5)", margin:"0 0 8px" }}>{title}</p>
      <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"rgba(255,255,255,0.22)", margin:"0 auto", maxWidth:360 }}>{sub}</p>
    </div>
  );
}

function Spin() {
  return <span style={{ display:"inline-block", width:13, height:13, border:"2px solid rgba(255,255,255,0.3)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin 0.7s linear infinite" }} />;
}

function timeAgo(d) {
  const s = Math.floor((Date.now() - d) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s/60)}m ago`;
  if (s < 86400) return `${Math.floor(s/3600)}h ago`;
  return `${Math.floor(s/86400)}d ago`;
}

const S = {
  root: { maxWidth:1140, margin:"0 auto", padding:"2.5rem 1.5rem" },
  toast: { position:"fixed", top:72, right:24, zIndex:9999, padding:"11px 18px", borderRadius:12, fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:500, display:"flex", alignItems:"center", gap:8, boxShadow:"0 8px 24px rgba(0,0,0,0.5)" },
  t_success: { background:"#052e16", border:"1px solid #16a34a", color:"#4ade80" },
  t_error:   { background:"#2d0909", border:"1px solid #dc2626", color:"#f87171" },
  t_warn:    { background:"#261900", border:"1px solid #d97706", color:"#fbbf24" },

  header: { display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"2rem", gap:"1rem", flexWrap:"wrap" },
  greeting: { fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:700, color:"#fff", margin:"0 0 8px" },
  sub: { fontFamily:"'DM Sans',sans-serif", fontSize:15, color:"rgba(255,255,255,0.38)", margin:0 },
  headerRight: { display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" },

  trustCard: { display:"flex", alignItems:"center", gap:10, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:"12px 16px" },
  trustRing: { position:"relative", width:48, height:48, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 },
  trustNum: { position:"absolute", fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:700 },
  trustLabel: { fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.35)", textTransform:"uppercase", letterSpacing:"0.05em", margin:"0 0 2px" },
  trustStatus: { fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, margin:0 },

  profileBtn: { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, color:"rgba(255,255,255,0.7)", fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:500, padding:"10px 16px", cursor:"pointer" },

  profileCard: { background:"#0f0f18", border:"1px solid rgba(99,102,241,0.25)", borderRadius:18, padding:"1.5rem", marginBottom:"1.5rem" },
  profileTitle: { fontFamily:"'DM Sans',sans-serif", fontSize:16, fontWeight:600, color:"#fff", margin:"0 0 6px", display:"flex", alignItems:"center", gap:10 },
  aiTag: { fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, color:"#a5b4fc", background:"rgba(99,102,241,0.15)", border:"1px solid rgba(99,102,241,0.25)", borderRadius:100, padding:"2px 9px" },
  profileDesc: { fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.35)", margin:"0 0 1.25rem" },
  profileForm: { display:"flex", flexDirection:"column", gap:"0.9rem" },
  fieldGroup: { display:"flex", flexDirection:"column", gap:6 },
  label: { fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:500, color:"rgba(255,255,255,0.4)", textTransform:"uppercase", letterSpacing:"0.05em" },
  input: { background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:10, color:"#fff", fontFamily:"'DM Sans',sans-serif", fontSize:14, padding:"11px 14px", outline:"none", width:"100%", boxSizing:"border-box" },
  primaryBtn: { background:"#6366f1", border:"none", borderRadius:10, color:"#fff", fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:600, padding:"10px 20px", cursor:"pointer", display:"flex", alignItems:"center", gap:6, alignSelf:"flex-start" },

  tabs: { display:"flex", gap:2, marginBottom:"1.75rem", borderBottom:"1px solid rgba(255,255,255,0.07)" },

  controls: { display:"flex", gap:10, marginBottom:"1.25rem", alignItems:"center", flexWrap:"wrap" },
  searchBox: { flex:1, minWidth:260, display:"flex", alignItems:"center", gap:10, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:12, padding:"0 14px" },
  searchInput: { background:"none", border:"none", color:"#fff", fontFamily:"'DM Sans',sans-serif", fontSize:14, padding:"12px 0", flex:1, outline:"none" },
  clearBtn: { background:"none", border:"none", color:"rgba(255,255,255,0.3)", cursor:"pointer", fontSize:13, padding:"4px" },
  matchToggle: { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, color:"rgba(255,255,255,0.5)", fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:500, padding:"10px 16px", cursor:"pointer", whiteSpace:"nowrap" },
  matchToggleActive: { background:"rgba(99,102,241,0.15)", borderColor:"rgba(99,102,241,0.35)", color:"#a5b4fc" },

  profileNudge: { display:"flex", alignItems:"center", gap:10, background:"rgba(99,102,241,0.06)", border:"1px solid rgba(99,102,241,0.18)", borderRadius:12, padding:"12px 18px", marginBottom:"1.25rem", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.5)", transition:"background 0.2s" },
  nudgeArrow: { marginLeft:"auto", color:"#818cf8" },

  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(340px, 1fr))", gap:16 },
  skeleton: { height:240, borderRadius:18, border:"1px solid rgba(255,255,255,0.05)" },

  card: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.07)", borderRadius:18, padding:"1.4rem", display:"flex", flexDirection:"column", gap:11, position:"relative" },
  matchBadge: { alignSelf:"flex-start", fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:100, letterSpacing:"0.02em" },
  cardHead: { display:"flex", alignItems:"flex-start", gap:12 },
  logo: { width:46, height:46, borderRadius:12, flexShrink:0, background:"rgba(99,102,241,0.15)", color:"#818cf8", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:700 },
  jobTitle: { fontFamily:"'DM Sans',sans-serif", fontSize:15, fontWeight:600, color:"#fff", margin:"0 0 3px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" },
  jobCo: { fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.38)", margin:0 },
  appliedPill: { fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, color:"#34d399", background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.25)", borderRadius:100, padding:"3px 9px", whiteSpace:"nowrap", flexShrink:0 },

  tags: { display:"flex", gap:6, flexWrap:"wrap" },
  skillRow: { display:"flex", gap:6, flexWrap:"wrap" },
  skillChip: { fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.4)", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:100, padding:"3px 9px" },
  skillMatched: { color:"#a5b4fc", background:"rgba(99,102,241,0.1)", border:"1px solid rgba(99,102,241,0.25)" },

  desc: { fontFamily:"'DM Sans',sans-serif", fontSize:13, lineHeight:1.65, color:"rgba(255,255,255,0.32)", margin:0 },
  cardFoot: { display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.05)", marginTop:"auto" },
  age: { fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(255,255,255,0.2)" },
  btnApply:   { background:"#6366f1", border:"none", borderRadius:10, color:"#fff", fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, padding:"9px 18px", cursor:"pointer", display:"flex", alignItems:"center", gap:6 },
  btnApplied: { background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.3)", borderRadius:10, color:"#34d399", fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, padding:"9px 18px", cursor:"default" },

  appList: { display:"flex", flexDirection:"column", gap:10 },
  appCard: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.07)", borderRadius:16, padding:"1.1rem 1.3rem", display:"flex", alignItems:"center", gap:14, position:"relative", overflow:"hidden" },
  appBar: { position:"absolute", left:0, top:0, bottom:0, width:3 },
  appTitle: { fontFamily:"'DM Sans',sans-serif", fontSize:15, fontWeight:600, color:"#fff", margin:"0 0 3px" },
  appCo:    { fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.38)", margin:"0 0 4px" },
  appDate:  { fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(255,255,255,0.2)", margin:0 },
};

const css = `
  @keyframes spin    { to{transform:rotate(360deg)} }
  @keyframes shimmer { 0%{background-position:100% 0} 100%{background-position:-100% 0} }
  @keyframes fadeIn  { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
  .fade-in  { animation: fadeIn 0.2s ease; }
  .shimmer  { background: linear-gradient(90deg,#111118 25%,#17171f 50%,#111118 75%); background-size:400% 100%; animation:shimmer 1.6s ease infinite; }
  .card-hover { transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease; }
  .card-hover:hover { transform: translateY(-3px); border-color: rgba(99,102,241,0.35) !important; box-shadow: 0 8px 32px rgba(99,102,241,0.07) !important; }
  .app-hover { transition: border-color 0.2s; }
  .app-hover:hover { border-color: rgba(255,255,255,0.13) !important; }
  input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2) !important; }
  select option { background: #1a1a26; }
  button:disabled { cursor: not-allowed !important; opacity: 0.55 !important; }
`;