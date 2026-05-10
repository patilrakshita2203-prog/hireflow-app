import { useEffect, useState, useMemo } from "react";
import {
  collection, query, where, onSnapshot,
  addDoc, updateDoc, deleteDoc, doc, serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

const EMPTY = {
  title: "",
  description: "",
  location: "",
  type: "Full-time",
  salary: "",
  skills: ""
};

export default function EmployerDashboard() {
  const { user, userDoc } = useAuth();

  const employerId = useMemo(() => {
    return user?.uid || userDoc?.uid || null;
  }, [user, userDoc]);

  const [jobs, setJobs] = useState([]);
  const [applications, setApps] = useState([]);

  const [tab, setTab] = useState("jobs");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const [toast, setToast] = useState(null);
  const [filterJob, setFilterJob] = useState(null);


  /* ── Realtime: employer's jobs ── */
useEffect(() => {
    if (!employerId) return;

    const q = query(
      collection(db, "jobs"),
      where("employerId", "==", employerId)
    );

    return onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setJobs(data);
    });
  }, [employerId]);

  /* ── Realtime: all applications for this employer ── */
  useEffect(() => {
    if (!employerId) return;

    const q = query(
      collection(db, "applications"),
      where("employerId", "==", employerId)
    );

    return onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setApps(data);
    });
  }, [employerId]);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function postJob(e) {
    e.preventDefault();
    if (!employerId) return;

    setSaving(true);

    try {
      await addDoc(collection(db, "jobs"), {
        ...form,
        employerId,
        companyName: userDoc?.name || "Company",
        status: "open",
        createdAt: serverTimestamp(),
      });

      setForm(EMPTY);
      setShowForm(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

    async function toggleStatus(job) {
    await updateDoc(doc(db, "jobs", job.id), {
      status: job.status === "open" ? "closed" : "open",
    });

    notify(`Job ${job.status === "open" ? "closed" : "reopened"}.`, "warn");
  }

   async function deleteJob(id) {
    await deleteDoc(doc(db, "jobs", id));
  }


  async function setAppStatus(appId, status) {
    await updateDoc(doc(db, "applications", appId), { status });
  }
  function notify(msg, type) {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  const visibleApps = filterJob
    ? applications.filter((a) => a.jobId === filterJob)
    : applications;

  const openCount = jobs.filter((j) => j.status === "open").length;
  const pendingCount = applications.filter((a) => a.status === "pending").length;
const acceptedCount = applications.filter((a) => a.status === "accepted").length;

if (!employerId) {
  return <p style={{ color: "white" }}>Loading employer dashboard...</p>;
}

return (
    <div style={S.root}>
      <style>{css}</style>

      {toast && (
        <div style={{ ...S.toast, ...(S[`t_${toast.type}`] || {}) }}>
          {toast.type === "success" ? "✓" : toast.type === "warn" ? "⚠" : "✕"} {toast.msg}
        </div>
      )}

      {/* Header */}
      <div style={S.header}>
        <div>
          <h1 style={S.greeting}>Welcome back, {userDoc?.name?.split(" ")[0]} 🏢</h1>
          <p style={S.sub}>Manage your job postings and review applicants in real time</p>
        </div>
        <div style={S.pills}>
          <Pill label="Active jobs"   value={openCount} />
          <Pill label="Applicants"    value={applications.length} />
          <Pill label="Pending"       value={pendingCount}  accent="#f59e0b" />
          <Pill label="Accepted"      value={acceptedCount} accent="#10b981" />
        </div>
      </div>

      {/* Tabs */}
      <div style={S.tabs}>
        <TabBtn active={tab === "jobs"}       onClick={() => setTab("jobs")}       count={jobs.length}>Job postings</TabBtn>
        <TabBtn active={tab === "applicants"} onClick={() => setTab("applicants")} count={applications.length}>All applicants</TabBtn>
      </div>

      {/* ── JOBS TAB ── */}
      {tab === "jobs" && (
        <div>
          <div style={S.sectionBar}>
            <h2 style={S.sectionTitle}>Your postings</h2>
            <button style={S.primaryBtn} onClick={() => setShowForm((v) => !v)}>
              {showForm ? "✕ Cancel" : "+ Post a job"}
            </button>
          </div>

          {/* Post job form */}
          {showForm && (
            <div style={S.formCard} className="fade-in">
              <h3 style={S.formTitle}>New job posting</h3>
              <form onSubmit={postJob} style={S.form}>
                <div style={S.row}>
                  <Field label="Job title *"       name="title"    value={form.title}    onChange={handleChange} placeholder="e.g. Senior Product Manager" required />
                  <Field label="Location *"         name="location" value={form.location} onChange={handleChange} placeholder="e.g. Remote / Mumbai" required />
                </div>
                <div style={S.row}>
                  <div style={S.fieldGroup}>
                    <label style={S.label}>Employment type</label>
                    <select style={S.input} name="type" value={form.type} onChange={handleChange}>
                      {["Full-time","Part-time","Contract","Freelance","Internship"].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <Field label="Salary / Rate" name="salary" value={form.salary} onChange={handleChange} placeholder="e.g. ₹12 LPA or $60/hr" />
                </div>
                <Field label="Required skills (comma separated)" name="skills" value={form.skills} onChange={handleChange} placeholder="e.g. React, Node.js, SQL" />
                <div style={S.fieldGroup}>
                  <label style={S.label}>Job description *</label>
                  <textarea
                    style={{ ...S.input, minHeight: 110, resize: "vertical" }}
                    name="description" value={form.description} onChange={handleChange}
                    placeholder="Describe the role, responsibilities, and requirements…"
                    required rows={5}
                  />
                </div>
                <div style={S.formActions}>
                  <button type="button" style={S.ghostBtn} onClick={() => setShowForm(false)}>Cancel</button>
                  <button type="submit" style={S.primaryBtn} disabled={saving}>
                    {saving ? <Spin /> : "Publish job →"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {jobs.length === 0 ? (
            <Empty icon="📋" title="No jobs posted yet" sub="Post your first job to start receiving applications." />
          ) : (
            <div style={S.jobList}>
              {jobs.map((job) => {
                const jobApps = applications.filter((a) => a.jobId === job.id);
                return (
                  <div key={job.id} style={{ ...S.jobCard, opacity: job.status === "closed" ? 0.6 : 1 }} className="card-hover">
                    <div style={S.jobCardInner}>
                      <div style={S.jobLogo}>{job.companyName?.[0]?.toUpperCase() || "?"}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={S.jobTitleRow}>
                          <h3 style={S.jobTitle}>{job.title}</h3>
                          <span style={{ ...S.statusDot, ...(job.status === "open" ? S.dotOpen : S.dotClosed) }}>
                            {job.status}
                          </span>
                        </div>
                        <div style={S.jobMeta}>
                          {job.location && <span>📍 {job.location}</span>}
                          {job.type     && <span>💼 {job.type}</span>}
                          {job.salary   && <span>💰 {job.salary}</span>}
                        </div>
                        {job.skills && (
                          <div style={S.skillsRow}>
                            {job.skills.split(",").map((s) => s.trim()).filter(Boolean).map((s) => (
                              <span key={s} style={S.skillChip}>{s}</span>
                            ))}
                          </div>
                        )}
                        <p style={S.jobDesc}>{job.description?.slice(0, 130)}{job.description?.length > 130 ? "…" : ""}</p>
                      </div>
                      <div style={S.jobActions}>
                        <button style={S.ghostBtn} onClick={() => toggleStatus(job)}>
                          {job.status === "open" ? "Close" : "Reopen"}
                        </button>
                        <button style={S.dangerBtn} onClick={() => deleteJob(job.id)}>Delete</button>
                      </div>
                    </div>
                    <div style={S.jobFooter}>
                      <span style={S.appCount}>
                        {jobApps.length} applicant{jobApps.length !== 1 ? "s" : ""}
                        {jobApps.filter((a) => a.status === "pending").length > 0 && (
                          <span style={S.pendingDot}> · {jobApps.filter((a) => a.status === "pending").length} pending</span>
                        )}
                      </span>
                      {jobApps.length > 0 && (
                        <button style={S.linkBtn} onClick={() => { setFilterJob(job.id); setTab("applicants"); }}>
                          View applicants →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── APPLICANTS TAB ── */}
      {tab === "applicants" && (
        <div>
          <div style={S.sectionBar}>
            <h2 style={S.sectionTitle}>
              {filterJob
                ? `Applicants — ${jobs.find((j) => j.id === filterJob)?.title || "Job"}`
                : "All applicants"}
            </h2>
            {filterJob && (
              <button style={S.ghostBtn} onClick={() => setFilterJob(null)}>Show all</button>
            )}
          </div>

          {/* Filter pills */}
          {jobs.length > 0 && !filterJob && (
            <div style={S.filterRow}>
              {jobs.map((j) => (
                <button
                  key={j.id}
                  style={{ ...S.filterChip, ...(filterJob === j.id ? S.filterChipActive : {}) }}
                  onClick={() => setFilterJob(filterJob === j.id ? null : j.id)}
                >
                  {j.title}
                  <span style={S.filterCount}>{applications.filter((a) => a.jobId === j.id).length}</span>
                </button>
              ))}
            </div>
          )}

          {visibleApps.length === 0 ? (
            <Empty icon="👥" title="No applicants yet" sub="Applications will appear here the moment a worker applies." />
          ) : (
            <div style={S.appList}>
              {visibleApps.map((app) => {
                const sc = STATUS_COLORS[app.status] || STATUS_COLORS.pending;
                return (
                  <div key={app.id} style={S.appCard} className="app-hover">
                    <div style={{ ...S.appBar, background: sc.color }} />
                    <div style={S.appAvatar}>{app.workerName?.[0]?.toUpperCase() || "?"}</div>
                    <div style={{ flex: 1 }}>
                      <p style={S.appName}>{app.workerName}</p>
                      <p style={S.appEmail}>{app.workerEmail}</p>
                      <p style={S.appJob}>Applied for: <strong style={{ color: "rgba(255,255,255,0.6)" }}>{app.jobTitle}</strong></p>
                      <p style={S.appDate}>
                        {app.appliedAt?.seconds ? timeAgo(new Date(app.appliedAt.seconds * 1000)) : "recently"}
                      </p>
                    </div>
                    <div style={S.appRight}>
                      <span style={{ ...S.statusChip, color: sc.color, background: sc.bg, border: `1px solid ${sc.border}` }}>
                        {app.status}
                      </span>
                      <div style={S.actionRow}>
                        <ActionBtn color="#10b981" disabled={app.status === "accepted"}  onClick={() => setAppStatus(app.id, "accepted")}>✓ Accept</ActionBtn>
                        <ActionBtn color="#6366f1" disabled={app.status === "reviewing"} onClick={() => setAppStatus(app.id, "reviewing")}>👁 Review</ActionBtn>
                        <ActionBtn color="#ef4444" disabled={app.status === "rejected"}  onClick={() => setAppStatus(app.id, "rejected")}>✕ Reject</ActionBtn>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
/* ── helpers ── */
const STATUS_COLORS = {
  pending:   { color: "#f59e0b", bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.25)"  },
  accepted:  { color: "#10b981", bg: "rgba(16,185,129,0.1)",  border: "rgba(16,185,129,0.25)"  },
  rejected:  { color: "#ef4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.25)"   },
  reviewing: { color: "#6366f1", bg: "rgba(99,102,241,0.1)",  border: "rgba(99,102,241,0.25)"  },
};

function timeAgo(d) {
  const s = Math.floor((Date.now() - d) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s/60)}m ago`;
  if (s < 86400) return `${Math.floor(s/3600)}h ago`;
  return `${Math.floor(s/86400)}d ago`;
}

function Pill({ label, value, accent }) {
  return (
    <div style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${accent?accent+"30":"rgba(255,255,255,0.08)"}`, borderRadius:14, padding:"13px 20px", textAlign:"center", minWidth:88 }}>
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

function Field({ label, name, value, onChange, placeholder, required }) {
  return (
    <div style={S.fieldGroup}>
      <label style={S.label}>{label}</label>
      <input style={S.input} name={name} value={value} onChange={onChange} placeholder={placeholder} required={required} />
    </div>
  );
}

function ActionBtn({ color, children, onClick, disabled }) {
  return (
    <button
      onClick={onClick} disabled={disabled}
      style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:500, padding:"6px 12px", borderRadius:8, border:`1px solid ${color}40`, background:`${color}12`, color, cursor:disabled?"not-allowed":"pointer", opacity:disabled?0.4:1, transition:"all 0.15s" }}
    >
      {children}
    </button>
  );
}

function Empty({ icon, title, sub }) {
  return (
    <div style={{ textAlign:"center", padding:"5rem 2rem" }}>
      <p style={{ fontSize:42, margin:"0 0 14px" }}>{icon}</p>
      <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:17, fontWeight:600, color:"rgba(255,255,255,0.5)", margin:"0 0 8px" }}>{title}</p>
      <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"rgba(255,255,255,0.22)", margin:"0 auto", maxWidth:340 }}>{sub}</p>
    </div>
  );
}

function Spin() {
  return <span style={{ display:"inline-block", width:13, height:13, border:"2px solid rgba(255,255,255,0.3)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin 0.7s linear infinite" }} />;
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
  pills: { display:"flex", gap:10, flexWrap:"wrap" },

  tabs: { display:"flex", gap:2, marginBottom:"1.75rem", borderBottom:"1px solid rgba(255,255,255,0.07)" },
  sectionBar: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"1.25rem" },
  sectionTitle: { fontFamily:"'DM Sans',sans-serif", fontSize:18, fontWeight:600, color:"#fff", margin:0 },

  primaryBtn: { background:"#6366f1", border:"none", borderRadius:10, color:"#fff", fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:600, padding:"10px 20px", cursor:"pointer", display:"flex", alignItems:"center", gap:6 },
  ghostBtn: { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, color:"rgba(255,255,255,0.7)", fontFamily:"'DM Sans',sans-serif", fontSize:13, padding:"8px 14px", cursor:"pointer" },
  dangerBtn: { background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:8, color:"#f87171", fontFamily:"'DM Sans',sans-serif", fontSize:13, padding:"8px 14px", cursor:"pointer" },
  linkBtn: { background:"none", border:"none", color:"#818cf8", fontFamily:"'DM Sans',sans-serif", fontSize:13, cursor:"pointer", padding:0 },

  formCard: { background:"#0f0f18", border:"1px solid rgba(99,102,241,0.25)", borderRadius:18, padding:"1.75rem", marginBottom:"1.5rem" },
  formTitle: { fontFamily:"'DM Sans',sans-serif", fontSize:16, fontWeight:600, color:"#fff", margin:"0 0 1.25rem" },
  form: { display:"flex", flexDirection:"column", gap:"1rem" },
  row: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem" },
  fieldGroup: { display:"flex", flexDirection:"column", gap:6 },
  label: { fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:500, color:"rgba(255,255,255,0.4)", textTransform:"uppercase", letterSpacing:"0.05em" },
  input: { background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:10, color:"#fff", fontFamily:"'DM Sans',sans-serif", fontSize:14, padding:"11px 14px", outline:"none", width:"100%", boxSizing:"border-box" },
  formActions: { display:"flex", justifyContent:"flex-end", gap:10 },

  jobList: { display:"flex", flexDirection:"column", gap:12 },
  jobCard: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.07)", borderRadius:18, overflow:"hidden" },
  jobCardInner: { display:"flex", alignItems:"flex-start", gap:14, padding:"1.3rem" },
  jobLogo: { width:46, height:46, borderRadius:12, flexShrink:0, background:"rgba(99,102,241,0.15)", color:"#818cf8", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:700 },
  jobTitleRow: { display:"flex", alignItems:"center", gap:10, marginBottom:6 },
  jobTitle: { fontFamily:"'DM Sans',sans-serif", fontSize:16, fontWeight:600, color:"#fff", margin:0 },
  statusDot: { fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:600, letterSpacing:"0.06em", textTransform:"uppercase", padding:"3px 9px", borderRadius:100 },
  dotOpen:   { background:"rgba(16,185,129,0.12)", color:"#34d399", border:"1px solid rgba(16,185,129,0.25)" },
  dotClosed: { background:"rgba(100,100,100,0.12)", color:"#888", border:"1px solid rgba(100,100,100,0.2)" },
  jobMeta: { display:"flex", gap:14, fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.35)", marginBottom:8, flexWrap:"wrap" },
  skillsRow: { display:"flex", gap:6, flexWrap:"wrap", marginBottom:8 },
  skillChip: { fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#a5b4fc", background:"rgba(99,102,241,0.1)", border:"1px solid rgba(99,102,241,0.2)", borderRadius:100, padding:"2px 9px" },
  jobDesc: { fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.3)", margin:0, lineHeight:1.6 },
  jobActions: { display:"flex", flexDirection:"column", gap:6, flexShrink:0 },
  jobFooter: { display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 1.3rem", borderTop:"1px solid rgba(255,255,255,0.05)", background:"rgba(255,255,255,0.015)" },
  appCount: { fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.4)" },
  pendingDot: { color:"#fbbf24" },

  filterRow: { display:"flex", gap:8, flexWrap:"wrap", marginBottom:"1.25rem" },
  filterChip: { background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:100, color:"rgba(255,255,255,0.5)", fontFamily:"'DM Sans',sans-serif", fontSize:13, padding:"6px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:8 },
  filterChipActive: { background:"rgba(99,102,241,0.15)", borderColor:"rgba(99,102,241,0.35)", color:"#a5b4fc" },
  filterCount: { background:"rgba(255,255,255,0.1)", borderRadius:100, fontSize:11, padding:"1px 6px" },

  appList: { display:"flex", flexDirection:"column", gap:10 },
  appCard: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.07)", borderRadius:16, padding:"1.1rem 1.3rem", display:"flex", alignItems:"center", gap:14, position:"relative", overflow:"hidden", flexWrap:"wrap" },
  appBar: { position:"absolute", left:0, top:0, bottom:0, width:3 },
  appAvatar: { width:44, height:44, borderRadius:50, flexShrink:0, background:"rgba(99,102,241,0.12)", color:"#818cf8", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:700 },
  appName:  { fontFamily:"'DM Sans',sans-serif", fontSize:15, fontWeight:600, color:"#fff", margin:"0 0 2px" },
  appEmail: { fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.35)", margin:"0 0 3px" },
  appJob:   { fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(255,255,255,0.25)", margin:"0 0 3px" },
  appDate:  { fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.18)", margin:0 },
  appRight: { display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8, marginLeft:"auto" },
  statusChip: { fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:600, letterSpacing:"0.04em", textTransform:"capitalize", padding:"5px 13px", borderRadius:100, whiteSpace:"nowrap" },
  actionRow: { display:"flex", gap:6 },
};

const css = `
  @keyframes spin { to{transform:rotate(360deg)} }
  @keyframes fadeIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
  .fade-in { animation: fadeIn 0.2s ease; }
  .card-hover { transition: border-color 0.2s, box-shadow 0.2s; }
  .card-hover:hover { border-color: rgba(99,102,241,0.3) !important; box-shadow: 0 6px 24px rgba(99,102,241,0.06) !important; }
  .app-hover { transition: border-color 0.2s; }
  .app-hover:hover { border-color: rgba(255,255,255,0.13) !important; }
  select option { background: #1a1a26; }
  input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2) !important; }
  button:disabled { cursor: not-allowed !important; }
  @media (max-width: 600px) { .row { grid-template-columns: 1fr !important; } }
`;