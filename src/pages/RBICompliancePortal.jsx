import { useState } from "react";

// ══════════════════════════════════════════════════════════════════
// SHARED DATA
// ══════════════════════════════════════════════════════════════════
const rules = [
  { id: 3,  desc: "Flag validation – LY T/Z/G flag vs CY status" },
  { id: 11, desc: "R flag DPD >0, OD>0, for all POS>0" },
  { id: 17, desc: "First after contract date EMI Date should be valid" },
  { id: 25, desc: "POS>Finance amount for Contract more than 1 year old, must be in NPA" },
  { id: 26, desc: "Default date and NPA date to be mapped contract wise" },
  { id: 27, desc: "NPA customer new business after default date" },
  { id: 30, desc: "Last EMI date should align with contract date" },
  { id: 31, desc: "Duplicate contract number across multiple loan register with different flag" },
];

const deviations = [
  { id: "DV-10234", contractNo: "HFL/VHL/2023/00782", contractDate: "12-Mar-2022", product: "Vehicle Loan",       financeAmt: "4,80,000",  emi: "11,240", flag: "T", dpd: 87,  pos: "3,21,450",  od: "3,45,000",  ruleId: 11, status: "Pending Review", reviewer: "Priya Menon", branch: "Chennai - Central", correctionMethod: "Data Correction" },
  { id: "DV-10235", contractNo: "HFL/CVL/2023/00341", contractDate: "05-Jun-2022", product: "Commercial Vehicle", financeAmt: "12,50,000", emi: "28,400", flag: "G", dpd: 0,   pos: "9,87,200",  od: "9,87,200",  ruleId: 3,  status: "Under Review",   reviewer: "Arjun Rajan",  branch: "Coimbatore",       correctionMethod: "Accept Deviation" },
  { id: "DV-10236", contractNo: "HFL/TL/2022/01120",  contractDate: "19-Nov-2021", product: "Tractor Loan",       financeAmt: "7,20,000",  emi: "16,800", flag: "Z", dpd: 0,   pos: "2,14,000",  od: "0",         ruleId: 25, status: "Reviewed",        reviewer: "Kavitha S",    branch: "Madurai",          correctionMethod: "Data Correction" },
  { id: "DV-10237", contractNo: "HFL/VHL/2022/00998", contractDate: "01-Aug-2022", product: "Vehicle Loan",       financeAmt: "3,60,000",  emi: "9,100",  flag: "R", dpd: 142, pos: "2,98,000",  od: "3,10,000",  ruleId: 11, status: "Escalated",       reviewer: "Suresh K",     branch: "Tiruppur",         correctionMethod: "Pending" },
  { id: "DV-10238", contractNo: "HFL/CVL/2021/00567", contractDate: "14-Feb-2021", product: "Commercial Vehicle", financeAmt: "22,00,000", emi: "51,200", flag: "G", dpd: 0,   pos: "15,40,000", od: "15,40,000", ruleId: 26, status: "Pending Review", reviewer: "Nirmala T",    branch: "Chennai - North",  correctionMethod: "Accept Deviation" },
  { id: "DV-10239", contractNo: "HFL/TL/2023/00204",  contractDate: "30-Sep-2022", product: "Tractor Loan",       financeAmt: "5,80,000",  emi: "13,500", flag: "T", dpd: 0,   pos: "4,20,000",  od: "0",         ruleId: 30, status: "Pending Review", reviewer: "Mohan R",      branch: "Salem",            correctionMethod: "Data Correction" },
  { id: "DV-10240", contractNo: "HFL/VHL/2022/01455", contractDate: "22-Jan-2022", product: "Vehicle Loan",       financeAmt: "6,10,000",  emi: "14,800", flag: "R", dpd: 210, pos: "4,55,000",  od: "4,78,000",  ruleId: 27, status: "Reviewed",        reviewer: "Deepa V",      branch: "Trichy",           correctionMethod: "Data Correction" },
  { id: "DV-10241", contractNo: "HFL/CVL/2022/00890", contractDate: "07-May-2022", product: "Commercial Vehicle", financeAmt: "18,50,000", emi: "43,100", flag: "T", dpd: 0,   pos: "11,20,000", od: "11,20,000", ruleId: 31, status: "Pending Review", reviewer: "Priya Menon",  branch: "Chennai - Central", correctionMethod: "Pending" },
];

const pendingApprovals = [
  { id: "DV-10234", contractNo: "HFL/VHL/2023/00782", contractDate: "12-Mar-2022", product: "Vehicle Loan",       branch: "Chennai - Central", ruleId: 11, ruleDesc: "R flag DPD >0, OD>0, for all POS>0",                          financeAmt: "4,80,000",  emi: "11,240", originalData: { flag:"T", dpd:"87",  pos:"3,21,450",  od:"3,45,000",  correctionMethod:"Data Correction"   }, updatedData: { flag:"R", dpd:"87",  pos:"3,21,450",  od:"3,21,450",  correctionMethod:"Data Correction"      }, reviewer:"Priya Menon", reviewedOn:"14 Jan 2025, 04:22 PM", reviewNote:"OD was incorrectly mapped to exceed POS. Source CBS data confirms OD should match POS at 3,21,450. Flag corrected from T to R based on DPD of 87 days.", submittedOn:"14 Jan 2025, 04:30 PM", priority:"High" },
  { id: "DV-10238", contractNo: "HFL/CVL/2021/00567", contractDate: "14-Feb-2021", product: "Commercial Vehicle", branch: "Chennai - North",  ruleId: 26, ruleDesc: "Default date and NPA date to be mapped contract wise",         financeAmt: "22,00,000", emi: "51,200", originalData: { flag:"G", dpd:"0",   pos:"15,40,000", od:"15,40,000", correctionMethod:"Accept Deviation"  }, updatedData: { flag:"G", dpd:"0",   pos:"15,40,000", od:"15,40,000", correctionMethod:"Accept Deviation"     }, reviewer:"Nirmala T",    reviewedOn:"15 Jan 2025, 11:10 AM", reviewNote:"Default date and NPA date are aligned per RBI norms. No correction needed. Deviation acceptable under OTR scheme.", submittedOn:"15 Jan 2025, 11:20 AM", priority:"Medium" },
  { id: "DV-10241", contractNo: "HFL/CVL/2022/00890", contractDate: "07-May-2022", product: "Commercial Vehicle", branch: "Chennai - Central", ruleId: 31, ruleDesc: "Duplicate contract number across multiple loan register", financeAmt: "18,50,000", emi: "43,100", originalData: { flag:"T", dpd:"0",   pos:"11,20,000", od:"11,20,000", correctionMethod:"Pending"           }, updatedData: { flag:"T", dpd:"0",   pos:"11,20,000", od:"11,20,000", correctionMethod:"Escalate to Head Office" }, reviewer:"Priya Menon",  reviewedOn:"16 Jan 2025, 02:45 PM", reviewNote:"Duplicate contract found in both Vehicle LR and CVL LR with different flags. Unable to resolve at branch level. Escalating to Head Office.", submittedOn:"16 Jan 2025, 02:55 PM", priority:"High" },
];

const historyData = [
  { id:"DV-10230", contractNo:"HFL/TL/2022/01120",  product:"Tractor Loan",       ruleId:25, branch:"Madurai",          reviewer:"Kavitha S",    approver:"Ramesh Chandran", action:"Approved",  actionDate:"10 Jan 2025, 03:15 PM", approverNote:"Correction validated against source data. Approved.", priority:"Medium" },
  { id:"DV-10231", contractNo:"HFL/VHL/2022/01455", product:"Vehicle Loan",       ruleId:27, branch:"Trichy",           reviewer:"Deepa V",      approver:"Ramesh Chandran", action:"Approved",  actionDate:"11 Jan 2025, 10:40 AM", approverNote:"NPA date mapping verified with CBS. Approved.", priority:"High" },
  { id:"DV-10232", contractNo:"HFL/CVL/2023/00341", product:"Commercial Vehicle", ruleId:3,  branch:"Coimbatore",       reviewer:"Arjun Rajan",  approver:"Ramesh Chandran", action:"Rejected",  actionDate:"12 Jan 2025, 09:05 AM", approverNote:"Insufficient justification for accepting deviation. Returned to reviewer for re-evaluation.", priority:"Low" },
  { id:"DV-10233", contractNo:"HFL/VHL/2022/00998", product:"Vehicle Loan",       ruleId:11, branch:"Tiruppur",         reviewer:"Suresh K",     approver:"Ramesh Chandran", action:"Sent Back", actionDate:"13 Jan 2025, 04:58 PM", approverNote:"DPD value mismatch with CBS. Reviewer to recheck and resubmit.", priority:"High" },
  { id:"DV-10228", contractNo:"HFL/TL/2023/00204",  product:"Tractor Loan",       ruleId:30, branch:"Salem",            reviewer:"Mohan R",      approver:"Ramesh Chandran", action:"Approved",  actionDate:"08 Jan 2025, 01:20 PM", approverNote:"Last EMI date corrected to align with contract. Approved.", priority:"Low" },
  { id:"DV-10227", contractNo:"HFL/CVL/2022/00445", product:"Commercial Vehicle", ruleId:17, branch:"Chennai - North",  reviewer:"Nirmala T",    approver:"Ramesh Chandran", action:"Approved",  actionDate:"07 Jan 2025, 11:55 AM", approverNote:"First EMI date validated. Deviation acceptable. Approved.", priority:"Medium" },
  { id:"DV-10225", contractNo:"HFL/VHL/2021/00312", product:"Vehicle Loan",       ruleId:26, branch:"Chennai - Central",reviewer:"Priya Menon",  approver:"Ramesh Chandran", action:"Rejected",  actionDate:"06 Jan 2025, 03:30 PM", approverNote:"Default date not updated in source system. Cannot approve. Escalate to IT.", priority:"High" },
];

// ══════════════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ══════════════════════════════════════════════════════════════════
const statusColors = {
  "Pending Review": { bg:"#FFF3CD", text:"#856404", dot:"#F0AD4E" },
  "Under Review":   { bg:"#CCE5FF", text:"#004085", dot:"#3A86FF" },
  "Reviewed":       { bg:"#D4EDDA", text:"#155724", dot:"#28A745" },
  "Escalated":      { bg:"#F8D7DA", text:"#721C24", dot:"#DC3545" },
};

const StatusBadge = ({ status }) => {
  const c = statusColors[status] || statusColors["Pending Review"];
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:6, background:c.bg, color:c.text, borderRadius:20, padding:"3px 10px", fontSize:12, fontWeight:600 }}>
      <span style={{ width:7, height:7, borderRadius:"50%", background:c.dot, display:"inline-block" }} />{status}
    </span>
  );
};

const PriorityBadge = ({ p }) => {
  const c = { High:["#FEE2E2","#991B1B","#EF4444"], Medium:["#FEF9C3","#713F12","#EAB308"], Low:["#DCFCE7","#14532D","#22C55E"] }[p] || ["#F1F5F9","#475569","#94A3B8"];
  return <span style={{ background:c[0], color:c[1], fontSize:11, fontWeight:700, padding:"2px 9px", borderRadius:20, display:"inline-flex", alignItems:"center", gap:5 }}><span style={{ width:6, height:6, borderRadius:"50%", background:c[2], display:"inline-block" }} />{p}</span>;
};

const ActionBadge = ({ a }) => {
  const c = { Approved:["#D1FAE5","#065F46","#10B981"], Rejected:["#FEE2E2","#991B1B","#EF4444"], "Sent Back":["#FEF3C7","#78350F","#F59E0B"] }[a] || ["#F1F5F9","#475569","#94A3B8"];
  return <span style={{ background:c[0], color:c[1], fontSize:12, fontWeight:700, padding:"3px 12px", borderRadius:20, display:"inline-flex", alignItems:"center", gap:6 }}><span style={{ width:7, height:7, borderRadius:"50%", background:c[2] }} />{a}</span>;
};

// ══════════════════════════════════════════════════════════════════
// GLOBAL NAV
// ══════════════════════════════════════════════════════════════════
const ROLES = {
  reviewer: { name:"Priya Menon",       role:"Reviewer",      unit:"Chennai - Central", initial:"P", tabs:[{ id:"list",   label:"📋 Deviation List" },{ id:"detail", label:"🔍 Review Detail" }] },
  head:     { name:"Ramesh Chandran",   role:"Org Unit Head", unit:"Chennai Region",    initial:"R", tabs:[{ id:"approval",label:"⏳ Pending Approvals" },{ id:"history",label:"🕑 Approval History" }] },
};

function GlobalNav({ activeRole, setActiveRole, activePage, setActivePage, selectedDeviation }) {
  const roleInfo = ROLES[activeRole];
  return (
    <div style={{ background:"#0A2342", borderBottom:"1px solid #1E3A5F", position:"sticky", top:0, zIndex:100 }}>
      {/* Top bar */}
      <div style={{ padding:"0 28px", display:"flex", alignItems:"center", justifyContent:"space-between", height:58 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:36, height:36, borderRadius:9, background:"linear-gradient(135deg,#1D4ED8,#06B6D4)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 2px 10px rgba(29,78,216,0.4)" }}>
            <span style={{ color:"#fff", fontWeight:900, fontSize:13 }}>HFL</span>
          </div>
          <div>
            <div style={{ color:"#fff", fontWeight:700, fontSize:14 }}>RBI Compliance Portal</div>
            <div style={{ color:"#475569", fontSize:11 }}>Hinduja Leyland Finance · FY 2024–25</div>
          </div>
          <span style={{ background:"#1E3A5F", color:"#7EB8F7", fontSize:10, padding:"2px 8px", borderRadius:4, fontWeight:700, marginLeft:4, letterSpacing:0.5 }}>PRESALES DEMO</span>
        </div>

        {/* Role switcher */}
        <div style={{ display:"flex", background:"#0F1C2E", borderRadius:10, padding:4, gap:4, border:"1px solid #1E3A5F" }}>
          {Object.entries(ROLES).map(([key, r]) => (
            <button key={key} onClick={() => { setActiveRole(key); setActivePage(r.tabs[0].id); }}
              style={{ padding:"6px 16px", borderRadius:7, border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:700, transition:"all 0.15s",
                background: activeRole === key ? "linear-gradient(135deg,#1D4ED8,#2563EB)" : "transparent",
                color: activeRole === key ? "#fff" : "#475569",
                boxShadow: activeRole === key ? "0 2px 8px rgba(29,78,216,0.4)" : "none" }}>
              {key === "reviewer" ? "👤 Reviewer" : "🏛 Org Unit Head"}
            </button>
          ))}
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ textAlign:"right" }}>
            <div style={{ color:"#E2E8F0", fontSize:13, fontWeight:700 }}>{roleInfo.name}</div>
            <div style={{ color:"#3B82F6", fontSize:11, fontWeight:600 }}>{roleInfo.role} · {roleInfo.unit}</div>
          </div>
          <div style={{ width:36, height:36, borderRadius:"50%", background:"linear-gradient(135deg,#1D4ED8,#7C3AED)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:800, fontSize:14 }}>{roleInfo.initial}</div>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ padding:"0 28px", display:"flex", gap:4, borderTop:"1px solid #1E3A5F" }}>
        {roleInfo.tabs.map(tab => {
          const isDisabled = tab.id === "detail" && !selectedDeviation;
          return (
            <button key={tab.id}
              onClick={() => !isDisabled && setActivePage(tab.id)}
              style={{ padding:"10px 18px", border:"none", background:"transparent", cursor: isDisabled ? "not-allowed" : "pointer",
                fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, opacity: isDisabled ? 0.35 : 1,
                color: activePage === tab.id ? "#60A5FA" : "#475569",
                borderBottom: activePage === tab.id ? "2px solid #3B82F6" : "2px solid transparent",
                marginBottom:-1, transition:"all 0.15s" }}>
              {tab.label}{tab.id === "detail" && !selectedDeviation ? " (select a row first)" : ""}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PAGE 1 — DEVIATION LIST VIEW
// ══════════════════════════════════════════════════════════════════
function DeviationListView({ onSelectDeviation }) {
  const [search, setSearch] = useState("");
  const [filterRule, setFilterRule] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = deviations.filter(d => {
    const ms = d.contractNo.toLowerCase().includes(search.toLowerCase()) || d.product.toLowerCase().includes(search.toLowerCase()) || d.branch.toLowerCase().includes(search.toLowerCase());
    const mr = filterRule === "All" || d.ruleId === parseInt(filterRule);
    const mst = filterStatus === "All" || d.status === filterStatus;
    return ms && mr && mst;
  });

  const counts = { total: deviations.length, pending: deviations.filter(d=>d.status==="Pending Review").length, reviewed: deviations.filter(d=>d.status==="Reviewed").length, escalated: deviations.filter(d=>d.status==="Escalated").length };

  return (
    <div style={{ minHeight:"calc(100vh - 95px)", background:"#F0F2F7", fontFamily:"'DM Sans',sans-serif", margin:0, padding:"24px 32px 32px 32px", overflowY:"auto", scrollBehavior:"smooth" }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ margin:0, fontSize:24, fontWeight:800, color:"#0A2342", letterSpacing:-0.5 }}>Contract Deviation List</h1>
        <p style={{ margin:"4px 0 0", color:"#64748B", fontSize:13 }}>Review and validate RBI compliance deviations flagged across loan contracts in your org unit.</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
        {[
          { label:"Total Deviations", value:counts.total,     color:"#0A2342", bg:"#fff",    accent:"#2563EB" },
          { label:"Pending Review",   value:counts.pending,   color:"#856404", bg:"#FFFBEB", accent:"#F0AD4E" },
          { label:"Reviewed",         value:counts.reviewed,  color:"#155724", bg:"#F0FDF4", accent:"#28A745" },
          { label:"Escalated",        value:counts.escalated, color:"#721C24", bg:"#FFF5F5", accent:"#DC3545" },
        ].map(c => (
          <div key={c.label} style={{ background:c.bg, borderRadius:12, padding:"18px 20px", borderLeft:`4px solid ${c.accent}`, boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ color:"#64748B", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:0.8, marginBottom:6 }}>{c.label}</div>
            <div style={{ fontSize:32, fontWeight:800, color:c.color, lineHeight:1 }}>{c.value}</div>
          </div>
        ))}
      </div>

      <div style={{ background:"#fff", borderRadius:12, padding:"14px 20px", marginBottom:16, display:"flex", gap:16, alignItems:"center", boxShadow:"0 1px 4px rgba(0,0,0,0.06)", flexWrap:"wrap" }}>
        <div style={{ flex:1, minWidth:220, position:"relative" }}>
          <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#94A3B8" }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search contract, product, branch..."
            style={{ width:"100%", padding:"9px 12px 9px 36px", borderRadius:8, border:"1.5px solid #E2E8F0", fontSize:13, outline:"none", boxSizing:"border-box", fontFamily:"'DM Sans',sans-serif", color:"#0A2342" }} />
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:12, color:"#64748B", fontWeight:600 }}>Rule:</span>
          <select value={filterRule} onChange={e=>setFilterRule(e.target.value)} style={{ padding:"8px 12px", borderRadius:8, border:"1.5px solid #E2E8F0", fontSize:13, outline:"none", fontFamily:"'DM Sans',sans-serif", color:"#0A2342", background:"#fff" }}>
            <option value="All">All Rules</option>
            {rules.map(r=><option key={r.id} value={r.id}>Rule {r.id}</option>)}
          </select>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:12, color:"#64748B", fontWeight:600 }}>Status:</span>
          <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} style={{ padding:"8px 12px", borderRadius:8, border:"1.5px solid #E2E8F0", fontSize:13, outline:"none", fontFamily:"'DM Sans',sans-serif", color:"#0A2342", background:"#fff" }}>
            <option value="All">All Status</option>
            {Object.keys(statusColors).map(s=><option key={s}>{s}</option>)}
          </select>
        </div>
        <span style={{ color:"#64748B", fontSize:13 }}>{filtered.length} records</span>
      </div>

      <div style={{ background:"#fff", borderRadius:12, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#F8FAFC", borderBottom:"2px solid #E2E8F0" }}>
              {["Deviation ID","Contract No.","Product","Branch","Rule","DPD","POS (₹)","OD (₹)","Status","Correction","Action"].map(h=>(
                <th key={h} style={{ padding:"12px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:"#64748B", textTransform:"uppercase", letterSpacing:0.7, whiteSpace:"nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((d,i)=>(
              <tr key={d.id} style={{ borderBottom:"1px solid #F1F5F9", background: i%2===0?"#fff":"#FAFBFC", cursor:"pointer" }}
                onMouseEnter={e=>e.currentTarget.style.background="#EFF6FF"}
                onMouseLeave={e=>e.currentTarget.style.background=i%2===0?"#fff":"#FAFBFC"}>
                <td style={{ padding:"13px 14px", fontSize:13, color:"#2563EB", fontWeight:700 }}>{d.id}</td>
                <td style={{ padding:"13px 14px", fontSize:11, color:"#0A2342", fontWeight:600, fontFamily:"monospace" }}>{d.contractNo}</td>
                <td style={{ padding:"13px 14px", fontSize:13, color:"#334155" }}>{d.product}</td>
                <td style={{ padding:"13px 14px", fontSize:13, color:"#334155" }}>{d.branch}</td>
                <td style={{ padding:"13px 14px" }}><span style={{ background:"#EFF6FF", color:"#1D4ED8", fontSize:12, fontWeight:700, padding:"3px 8px", borderRadius:6 }}>Rule {d.ruleId}</span></td>
                <td style={{ padding:"13px 14px", fontSize:13, fontWeight:700, color:d.dpd>0?"#DC3545":"#334155" }}>{d.dpd}</td>
                <td style={{ padding:"13px 14px", fontSize:13, color:"#334155" }}>₹{d.pos}</td>
                <td style={{ padding:"13px 14px", fontSize:13, color:"#334155" }}>₹{d.od}</td>
                <td style={{ padding:"13px 14px" }}><StatusBadge status={d.status} /></td>
                <td style={{ padding:"13px 14px", fontSize:12, color:"#64748B" }}>{d.correctionMethod}</td>
                <td style={{ padding:"13px 14px" }}>
                  <button onClick={()=>onSelectDeviation(d)}
                    style={{ background:"#0A2342", color:"#fff", border:"none", borderRadius:7, padding:"7px 14px", fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
                    Review →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length===0 && <div style={{ padding:48, textAlign:"center", color:"#94A3B8", fontSize:14 }}>No deviations match the current filters.</div>}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PAGE 2 — DEVIATION DETAIL / REVIEW
// ══════════════════════════════════════════════════════════════════
function DeviationDetailView({ deviation, onBack }) {
  const rule = rules.find(r=>r.id===deviation.ruleId);
  const [dpd, setDpd] = useState(deviation.dpd.toString());
  const [pos, setPos] = useState(deviation.pos);
  const [od, setOd] = useState(deviation.od);
  const [flag, setFlag] = useState(deviation.flag);
  const [correctionMethod, setCorrectionMethod] = useState(deviation.correctionMethod==="Pending"?"Data Correction":deviation.correctionMethod);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState("review");

  const history = [
    { user:"System",      action:"Deviation flagged by Rule Engine",    time:"12 Jan 2025, 09:14 AM", type:"system" },
    { user:"Priya Menon", action:"Deviation assigned for review",       time:"13 Jan 2025, 10:32 AM", type:"assign" },
    { user:"Priya Menon", action:"Record opened for review",            time:"14 Jan 2025, 02:15 PM", type:"view"   },
  ];

  const handleSubmit = () => { if (!note.trim()) { alert("Please add a review note before submitting."); return; } setSubmitted(true); };
  const fS = { width:"100%", padding:"9px 12px", borderRadius:8, border:"1.5px solid #E2E8F0", fontSize:13, fontFamily:"'DM Sans',sans-serif", color:"#0A2342", boxSizing:"border-box", outline:"none", background:"#fff" };
  const rS = { ...fS, background:"#F8FAFC", color:"#64748B" };

  if (submitted) return (
    <div style={{ minHeight:"calc(100vh - 95px)", background:"#F0F2F7", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif" }}>
      <div style={{ background:"#fff", borderRadius:20, padding:48, textAlign:"center", maxWidth:440, boxShadow:"0 8px 32px rgba(0,0,0,0.1)" }}>
        <div style={{ width:72, height:72, borderRadius:"50%", background:"#D4EDDA", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", fontSize:32 }}>✓</div>
        <h2 style={{ margin:"0 0 8px", color:"#0A2342", fontSize:22, fontWeight:800 }}>Submitted for Approval</h2>
        <p style={{ color:"#64748B", fontSize:14, margin:"0 0 8px" }}>Deviation <strong>{deviation.id}</strong> has been reviewed and submitted to the Org Unit Head for approval.</p>
        <p style={{ color:"#94A3B8", fontSize:12, margin:"0 0 28px" }}>{deviation.contractNo}</p>
        <button onClick={onBack} style={{ background:"#0A2342", color:"#fff", border:"none", borderRadius:10, padding:"12px 28px", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>← Back to List</button>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:"calc(100vh - 95px)", background:"#F0F2F7", fontFamily:"'DM Sans',sans-serif", margin:0, padding:"20px 32px 32px 32px", overflowY:"auto", scrollBehavior:"smooth" }}>
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
            <button onClick={onBack} style={{ background:"none", border:"none", color:"#2563EB", fontSize:13, cursor:"pointer", padding:0, fontFamily:"'DM Sans',sans-serif", fontWeight:600 }}>← Deviation List</button>
            <span style={{ color:"#CBD5E1" }}>›</span>
            <span style={{ color:"#0A2342", fontSize:13, fontWeight:600 }}>{deviation.id}</span>
          </div>
          <h1 style={{ margin:0, fontSize:22, fontWeight:800, color:"#0A2342" }}>Deviation Detail & Review</h1>
        </div>
        <StatusBadge status={deviation.status} />
      </div>

      <div style={{ background:"#FFF3CD", border:"1px solid #FBBF24", borderRadius:10, padding:"14px 20px", marginBottom:20, display:"flex", gap:12, alignItems:"flex-start" }}>
        <span style={{ fontSize:20 }}>⚠️</span>
        <div>
          <div style={{ fontWeight:700, color:"#78350F", fontSize:14, marginBottom:2 }}>Rule {deviation.ruleId} Deviation Detected</div>
          <div style={{ color:"#92400E", fontSize:13 }}>{rule?.desc}</div>
        </div>
        <span style={{ marginLeft:"auto", background:"#FDE68A", color:"#78350F", fontSize:12, fontWeight:700, padding:"3px 10px", borderRadius:6, whiteSpace:"nowrap" }}>Rule {deviation.ruleId}</span>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:20 }}>
        <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
          <div style={{ background:"#fff", borderRadius:12, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ background:"#0A2342", padding:"13px 20px", display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ color:"#7EB8F7", fontSize:16 }}>📄</span>
              <span style={{ color:"#fff", fontWeight:700, fontSize:14 }}>Contract Information</span>
              <span style={{ marginLeft:"auto", fontFamily:"monospace", color:"#64748B", fontSize:11 }}>{deviation.contractNo}</span>
            </div>
            <div style={{ padding:20, display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
              {[["Deviation ID",deviation.id],["Contract No.",deviation.contractNo,true],["Contract Date",deviation.contractDate],["Product",deviation.product],["Finance Amount",`₹${deviation.financeAmt}`],["EMI Amount",`₹${deviation.emi}`],["Branch",deviation.branch],["Reviewer",deviation.reviewer],["Correction Method",deviation.correctionMethod]].map(([l,v,m])=>(
                <div key={l}>
                  <div style={{ fontSize:11, color:"#94A3B8", fontWeight:600, textTransform:"uppercase", letterSpacing:0.7, marginBottom:3 }}>{l}</div>
                  <div style={{ fontSize:13, color:"#0A2342", fontWeight:600, fontFamily:m?"monospace":"inherit" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background:"#fff", borderRadius:12, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ display:"flex", borderBottom:"2px solid #E2E8F0" }}>
              {[{ id:"review", label:"📝 Review & Edit" },{ id:"history", label:"🕑 Activity History" }].map(tab=>(
                <button key={tab.id} onClick={()=>setActiveTab(tab.id)} style={{ padding:"13px 20px", fontSize:13, fontWeight:700, border:"none", background:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", color:activeTab===tab.id?"#0A2342":"#94A3B8", borderBottom:activeTab===tab.id?"3px solid #2563EB":"3px solid transparent", marginBottom:-2 }}>{tab.label}</button>
              ))}
            </div>

            {activeTab==="review" && (
              <div style={{ padding:22 }}>
                <p style={{ margin:"0 0 18px", color:"#64748B", fontSize:13, background:"#EFF6FF", borderRadius:8, padding:"10px 14px", borderLeft:"3px solid #2563EB" }}>Fields highlighted in blue are editable. All changes will be logged.</p>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
                  <div><label style={{ fontSize:12, color:"#64748B", fontWeight:600, display:"block", marginBottom:5 }}>Contract No. (read-only)</label><input style={rS} value={deviation.contractNo} readOnly /></div>
                  <div><label style={{ fontSize:12, color:"#64748B", fontWeight:600, display:"block", marginBottom:5 }}>Contract Date (read-only)</label><input style={rS} value={deviation.contractDate} readOnly /></div>
                  <div><label style={{ fontSize:12, color:"#2563EB", fontWeight:600, display:"block", marginBottom:5 }}>Flag ✏️</label>
                    <select value={flag} onChange={e=>setFlag(e.target.value)} style={{ ...fS, border:"1.5px solid #2563EB" }}>{["R","T","G","Z"].map(f=><option key={f}>{f}</option>)}</select></div>
                  <div><label style={{ fontSize:12, color:"#2563EB", fontWeight:600, display:"block", marginBottom:5 }}>DPD ✏️</label><input style={{ ...fS, border:"1.5px solid #2563EB" }} value={dpd} onChange={e=>setDpd(e.target.value)} /></div>
                  <div><label style={{ fontSize:12, color:"#2563EB", fontWeight:600, display:"block", marginBottom:5 }}>POS (₹) ✏️</label><input style={{ ...fS, border:"1.5px solid #2563EB" }} value={pos} onChange={e=>setPos(e.target.value)} /></div>
                  <div><label style={{ fontSize:12, color:"#2563EB", fontWeight:600, display:"block", marginBottom:5 }}>OD (₹) ✏️</label><input style={{ ...fS, border:"1.5px solid #2563EB" }} value={od} onChange={e=>setOd(e.target.value)} /></div>
                  <div style={{ gridColumn:"span 3" }}><label style={{ fontSize:12, color:"#2563EB", fontWeight:600, display:"block", marginBottom:5 }}>Correction Method ✏️</label>
                    <select value={correctionMethod} onChange={e=>setCorrectionMethod(e.target.value)} style={{ ...fS, border:"1.5px solid #2563EB" }}>
                      {["Data Correction","Accept Deviation","Escalate to Head Office","No Action Required"].map(o=><option key={o}>{o}</option>)}
                    </select></div>
                </div>
              </div>
            )}

            {activeTab==="history" && (
              <div style={{ padding:24 }}>
                {history.map((h,i)=>(
                  <div key={i} style={{ display:"flex", gap:16, paddingBottom:20 }}>
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                      <div style={{ width:32, height:32, borderRadius:"50%", background:h.type==="system"?"#F1F5F9":"#EFF6FF", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>{h.type==="system"?"⚙️":h.type==="assign"?"👤":"👁️"}</div>
                      {i<history.length-1 && <div style={{ width:2, flex:1, background:"#E2E8F0", marginTop:4 }} />}
                    </div>
                    <div style={{ paddingTop:4 }}>
                      <div style={{ fontSize:13, fontWeight:600, color:"#0A2342" }}>{h.action}</div>
                      <div style={{ fontSize:12, color:"#94A3B8", marginTop:2 }}>{h.user} · {h.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ background:"#fff", borderRadius:12, padding:18, boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ fontWeight:700, color:"#0A2342", fontSize:14, marginBottom:4 }}>Review Note <span style={{ color:"#DC3545" }}>*</span></div>
            <p style={{ fontSize:12, color:"#94A3B8", margin:"0 0 10px" }}>Mandatory — explain the correction or why the deviation is acceptable.</p>
            <textarea rows={5} value={note} onChange={e=>setNote(e.target.value)} placeholder="e.g. DPD was incorrectly mapped due to system migration..."
              style={{ width:"100%", padding:"10px 12px", borderRadius:8, border:`1.5px solid ${note?"#2563EB":"#E2E8F0"}`, fontSize:13, resize:"vertical", fontFamily:"'DM Sans',sans-serif", boxSizing:"border-box", outline:"none", color:"#0A2342", lineHeight:1.6 }} />
            <div style={{ textAlign:"right", fontSize:11, color:"#94A3B8", marginTop:4 }}>{note.length} chars</div>
          </div>

          <div style={{ background:"#F0FDF4", borderRadius:12, padding:18, border:"1px solid #BBF7D0" }}>
            <div style={{ fontWeight:700, color:"#155724", fontSize:13, marginBottom:10 }}>📋 Change Summary</div>
            {[["Flag",deviation.flag,flag],["DPD",deviation.dpd.toString(),dpd],["POS",deviation.pos,pos],["OD",deviation.od,od],["Correction",deviation.correctionMethod,correctionMethod]].map(([l,o,c])=>{
              const changed = o!==c && o!=="Pending";
              return (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:13 }}>
                  <span style={{ color:"#64748B", fontWeight:600 }}>{l}</span>
                  <span style={{ color:changed?"#DC3545":"#334155", fontWeight:changed?700:400 }}>{changed?<span>{o} <span style={{ color:"#10B981" }}>→ {c}</span></span>:c}</span>
                </div>
              );
            })}
          </div>

          <div style={{ background:"#fff", borderRadius:12, padding:18, boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <button onClick={handleSubmit} style={{ width:"100%", background:"linear-gradient(135deg,#0A2342,#2563EB)", color:"#fff", border:"none", borderRadius:10, padding:"13px", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", marginBottom:10 }}>✓ Submit for Approval</button>
            <button onClick={onBack} style={{ width:"100%", background:"#F8FAFC", color:"#64748B", border:"1.5px solid #E2E8F0", borderRadius:10, padding:"11px", fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>← Back to List</button>
            <p style={{ fontSize:11, color:"#94A3B8", textAlign:"center", margin:"10px 0 0" }}>Submission notifies the Org Unit Head</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PAGE 3 — APPROVAL DETAIL (PENDING QUEUE)
// ══════════════════════════════════════════════════════════════════
function ApprovalDetailPage() {
  const [selected, setSelected] = useState(pendingApprovals[0]);
  const [approverNote, setApproverNote] = useState("");
  const [actionDone, setActionDone] = useState(null);
  const [dismissed, setDismissed] = useState([]);

  const visible = pendingApprovals.filter(d=>!dismissed.includes(d.id));

  const handleAction = (type) => {
    if (!approverNote.trim()) { alert("Please add an approver remark before proceeding."); return; }
    setActionDone({ type, id:selected.id });
    setDismissed(p=>[...p,selected.id]);
    setApproverNote("");
    const next = visible.find(d=>d.id!==selected.id);
    if (next) setSelected(next); else setSelected(null);
  };

  const fieldRow = (label,orig,updated) => {
    const changed = orig!==updated;
    return (
      <div style={{ display:"grid", gridTemplateColumns:"120px 1fr 1fr", gap:12, padding:"10px 0", borderBottom:"1px solid #E2E8F0", alignItems:"center" }}>
        <span style={{ fontSize:12, color:"#64748B", fontWeight:600 }}>{label}</span>
        <span style={{ fontSize:13, color:changed?"#94A3B8":"#334155", textDecoration:changed?"line-through":"none", fontFamily:"monospace" }}>{orig}</span>
        <span style={{ fontSize:13, fontWeight:700, color:changed?"#16A34A":"#334155", fontFamily:"monospace" }}>{updated}{changed&&<span style={{ marginLeft:6, fontSize:10, background:"#D1FAE5", color:"#065F46", padding:"1px 6px", borderRadius:4 }}>CHANGED</span>}</span>
    </div>
    );
  };

  return (
    <div style={{ display:"flex", height:"calc(100vh - 95px)", background:"#F0F2F7", fontFamily:"'DM Sans',sans-serif", margin:0, overflow:"hidden" }}>
      {/* Queue */}
      <div style={{ width:300, borderRight:"1px solid #E2E8F0", display:"flex", flexDirection:"column", flexShrink:0, background:"#fff", boxShadow:"1px 0 4px rgba(0,0,0,0.04)" }}>
        <div style={{ padding:"18px 20px", borderBottom:"1px solid #E2E8F0" }}>
          <div style={{ fontSize:11, color:"#2563EB", fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>Pending Approvals</div>
          <div style={{ fontSize:26, fontWeight:800, color:"#0A2342" }}>{visible.length} <span style={{ fontSize:13, color:"#64748B", fontWeight:400 }}>awaiting decision</span></div>
        </div>
        <div style={{ flex:1, overflowY:"auto" }}>
          {visible.length===0 && <div style={{ padding:32, textAlign:"center", color:"#94A3B8", fontSize:13 }}><div style={{ fontSize:36, marginBottom:12 }}>✅</div>All approvals processed!</div>}
          {visible.map(d=>(
            <div key={d.id} onClick={()=>setSelected(d)} style={{ padding:"15px 20px", borderBottom:"1px solid #F1F5F9", cursor:"pointer", background:selected?.id===d.id?"#EFF6FF":"transparent", borderLeft:selected?.id===d.id?"3px solid #2563EB":"3px solid transparent", transition:"all 0.15s" }}
              onMouseEnter={e=>{ if(selected?.id!==d.id) e.currentTarget.style.background="#F8FAFC"; }}
              onMouseLeave={e=>{ if(selected?.id!==d.id) e.currentTarget.style.background="transparent"; }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:5 }}>
                <span style={{ fontSize:13, fontWeight:700, color:"#2563EB" }}>{d.id}</span>
                <PriorityBadge p={d.priority} />
              </div>
              <div style={{ fontSize:11, color:"#94A3B8", fontFamily:"monospace", marginBottom:4 }}>{d.contractNo}</div>
              <div style={{ fontSize:12, color:"#334155" }}>{d.product} · {d.branch}</div>
              <div style={{ fontSize:11, color:"#94A3B8", marginTop:4 }}>Rule {d.ruleId} · {d.reviewer}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div style={{ flex:1, overflowY:"auto", padding:"24px 28px", scrollBehavior:"smooth" }}>
        {actionDone && (
          <div style={{ background:actionDone.type==="approve"?"#D1FAE5":actionDone.type==="reject"?"#FEE2E2":"#FEF3C7", border:`1px solid ${actionDone.type==="approve"?"#6EE7B7":actionDone.type==="reject"?"#FCA5A5":"#FDE68A"}`, borderRadius:10, padding:"12px 20px", marginBottom:20, display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontSize:18 }}>{actionDone.type==="approve"?"✅":actionDone.type==="reject"?"❌":"↩️"}</span>
            <span style={{ color:"#0A2342", fontSize:13, fontWeight:600 }}>{actionDone.id} — <strong>{actionDone.type==="approve"?"Approved":actionDone.type==="reject"?"Rejected":"Sent Back"}</strong>. Reviewer notified.</span>
            <button onClick={()=>setActionDone(null)} style={{ marginLeft:"auto", background:"none", border:"none", color:"#94A3B8", cursor:"pointer", fontSize:18 }}>×</button>
          </div>
        )}

        {!selected ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"60vh", color:"#94A3B8" }}>
            <div style={{ fontSize:52, marginBottom:16 }}>📭</div>
            <div style={{ fontSize:18, fontWeight:700, color:"#64748B" }}>No pending approvals</div>
          </div>
        ) : (
          <>
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20 }}>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:5 }}>
                  <span style={{ fontSize:20, fontWeight:900, color:"#0A2342" }}>{selected.id}</span>
                  <PriorityBadge p={selected.priority} />
                  <span style={{ background:"#EFF6FF", color:"#1D4ED8", fontSize:12, fontWeight:700, padding:"3px 10px", borderRadius:6 }}>Rule {selected.ruleId}</span>
                </div>
                <div style={{ fontFamily:"monospace", color:"#2563EB", fontSize:12, marginBottom:3 }}>{selected.contractNo}</div>
                <div style={{ color:"#64748B", fontSize:12 }}>{selected.product} · {selected.branch} · {selected.contractDate}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:11, color:"#94A3B8", marginBottom:2 }}>Submitted</div>
                <div style={{ fontSize:12, color:"#64748B", fontWeight:600 }}>{selected.submittedOn}</div>
              </div>
            </div>

            <div style={{ background:"#FFF3CD", border:"1px solid #FBBF24", borderRadius:10, padding:"13px 18px", marginBottom:20, display:"flex", gap:12 }}>
              <span style={{ fontSize:16 }}>⚠️</span>
              <div><div style={{ color:"#78350F", fontWeight:700, fontSize:13, marginBottom:2 }}>Rule {selected.ruleId} Violation</div><div style={{ color:"#92400E", fontSize:12 }}>{selected.ruleDesc}</div></div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
              <div style={{ background:"#fff", borderRadius:12, padding:18, boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize:11, color:"#2563EB", fontWeight:700, textTransform:"uppercase", letterSpacing:0.8, marginBottom:12 }}>Contract Info</div>
                {[["Finance Amt",`₹${selected.financeAmt}`],["EMI",`₹${selected.emi}`],["Reviewer",selected.reviewer],["Reviewed On",selected.reviewedOn]].map(([l,v])=>(
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:9 }}>
                    <span style={{ fontSize:12, color:"#64748B" }}>{l}</span><span style={{ fontSize:13, color:"#0A2342", fontWeight:600 }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ background:"#fff", borderRadius:12, padding:18, boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize:11, color:"#2563EB", fontWeight:700, textTransform:"uppercase", letterSpacing:0.8, marginBottom:10 }}>Reviewer's Note</div>
                <p style={{ margin:0, fontSize:13, color:"#64748B", lineHeight:1.7, fontStyle:"italic" }}>"{selected.reviewNote}"</p>
              </div>
            </div>

            <div style={{ background:"#fff", borderRadius:12, padding:20, boxShadow:"0 1px 4px rgba(0,0,0,0.06)", marginBottom:16 }}>
              <div style={{ fontSize:11, color:"#2563EB", fontWeight:700, textTransform:"uppercase", letterSpacing:0.8, marginBottom:4 }}>Data Comparison — Original vs Corrected</div>
              <p style={{ fontSize:12, color:"#94A3B8", margin:"0 0 14px" }}>Green values indicate fields changed by the reviewer. Review before deciding.</p>
              <div style={{ display:"grid", gridTemplateColumns:"120px 1fr 1fr", gap:12, marginBottom:8 }}>
                <span style={{ fontSize:11, color:"#64748B", fontWeight:700 }}>FIELD</span>
                <span style={{ fontSize:11, color:"#64748B", fontWeight:700 }}>ORIGINAL</span>
                <span style={{ fontSize:11, color:"#2563EB", fontWeight:700 }}>CORRECTED</span>
              </div>
              {fieldRow("Flag", selected.originalData.flag, selected.updatedData.flag)}
              {fieldRow("DPD",  selected.originalData.dpd,  selected.updatedData.dpd)}
              {fieldRow("POS",  selected.originalData.pos,  selected.updatedData.pos)}
              {fieldRow("OD",   selected.originalData.od,   selected.updatedData.od)}
              {fieldRow("Method", selected.originalData.correctionMethod, selected.updatedData.correctionMethod)}
            </div>

            <div style={{ background:"#fff", borderRadius:12, padding:20, boxShadow:"0 1px 4px rgba(0,0,0,0.06)", marginBottom:16 }}>
              <div style={{ fontWeight:700, color:"#0A2342", fontSize:14, marginBottom:4 }}>Approver Remark <span style={{ color:"#DC3545" }}>*</span></div>
              <p style={{ fontSize:12, color:"#94A3B8", margin:"0 0 10px" }}>Required for all actions. This will be recorded in the audit trail.</p>
              <textarea rows={3} value={approverNote} onChange={e=>setApproverNote(e.target.value)} placeholder="e.g. Correction validated against CBS data. Approved."
                style={{ width:"100%", padding:"11px 13px", borderRadius:8, border:`1.5px solid ${approverNote?"#2563EB":"#E2E8F0"}`, fontSize:13, resize:"vertical", fontFamily:"'DM Sans',sans-serif", boxSizing:"border-box", outline:"none", color:"#0A2342", background:"#fff", lineHeight:1.7 }} />
              <div style={{ textAlign:"right", fontSize:11, color:"#94A3B8", marginTop:4 }}>{approverNote.length} chars</div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
              <button onClick={()=>handleAction("approve")} style={{ padding:"15px", borderRadius:10, border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:14, background:"linear-gradient(135deg,#15803D,#22C55E)", color:"#fff", boxShadow:"0 4px 12px rgba(34,197,94,0.25)" }}>✓ Approve</button>
              <button onClick={()=>handleAction("sendback")} style={{ padding:"15px", borderRadius:10, border:"1.5px solid #F59E0B", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:14, background:"#FFFBEB", color:"#92400E" }}>↩ Send Back</button>
              <button onClick={()=>handleAction("reject")} style={{ padding:"15px", borderRadius:10, border:"1.5px solid #EF4444", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:14, background:"#FFF5F5", color:"#991B1B" }}>✕ Reject</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PAGE 4 — APPROVAL HISTORY
// ══════════════════════════════════════════════════════════════════
function ApprovalHistoryPage() {
  const [filterAction, setFilterAction] = useState("All");
  const [filterProduct, setFilterProduct] = useState("All");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);

  const filtered = historyData.filter(d => {
    const mA = filterAction==="All" || d.action===filterAction;
    const mP = filterProduct==="All" || d.product===filterProduct;
    const mS = d.contractNo.toLowerCase().includes(search.toLowerCase()) || d.id.toLowerCase().includes(search.toLowerCase()) || d.reviewer.toLowerCase().includes(search.toLowerCase());
    return mA && mP && mS;
  });

  const counts = { approved: historyData.filter(d=>d.action==="Approved").length, rejected: historyData.filter(d=>d.action==="Rejected").length, sentBack: historyData.filter(d=>d.action==="Sent Back").length };

  return (
    <div style={{ background:"#F0F2F7", minHeight:"calc(100vh - 95px)", fontFamily:"'DM Sans',sans-serif", margin:0, padding:"24px 32px 32px 32px", overflowY:"auto", scrollBehavior:"smooth" }}>
      <div style={{ marginBottom:22 }}>
        <h1 style={{ margin:0, fontSize:24, fontWeight:800, color:"#0A2342", letterSpacing:-0.5 }}>Approval History</h1>
        <p style={{ margin:"5px 0 0", color:"#64748B", fontSize:13 }}>Complete log of all approval decisions made by you across RBI compliance deviations.</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
        {[
          { label:"Total Processed", value:historyData.length, color:"#0A2342", bg:"#fff",    accent:"#2563EB" },
          { label:"Approved",        value:counts.approved,    color:"#155724", bg:"#F0FDF4", accent:"#28A745" },
          { label:"Rejected",        value:counts.rejected,    color:"#721C24", bg:"#FFF5F5", accent:"#DC3545" },
          { label:"Sent Back",       value:counts.sentBack,    color:"#856404", bg:"#FFFBEB", accent:"#F0AD4E" },
        ].map(c=>(
          <div key={c.label} style={{ background:c.bg, borderRadius:12, padding:"18px 20px", borderLeft:`4px solid ${c.accent}`, boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize:11, color:"#64748B", fontWeight:700, textTransform:"uppercase", letterSpacing:0.8, marginBottom:6 }}>{c.label}</div>
            <div style={{ fontSize:32, fontWeight:800, color:c.color, lineHeight:1 }}>{c.value}</div>
          </div>
        ))}
      </div>

      <div style={{ background:"#fff", borderRadius:12, padding:"14px 20px", marginBottom:16, display:"flex", gap:16, alignItems:"center", boxShadow:"0 1px 4px rgba(0,0,0,0.06)", flexWrap:"wrap" }}>
        <div style={{ flex:1, minWidth:200, position:"relative" }}>
          <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#94A3B8" }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search contract, deviation ID, reviewer..."
            style={{ width:"100%", padding:"9px 12px 9px 36px", borderRadius:8, border:"1.5px solid #E2E8F0", fontSize:13, outline:"none", boxSizing:"border-box", fontFamily:"'DM Sans',sans-serif", color:"#0A2342", background:"#fff" }} />
        </div>
        {[{ label:"Action:", value:filterAction, set:setFilterAction, opts:["All","Approved","Rejected","Sent Back"] },{ label:"Product:", value:filterProduct, set:setFilterProduct, opts:["All","Vehicle Loan","Tractor Loan","Commercial Vehicle"] }].map(f=>(
          <div key={f.label} style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:12, color:"#64748B", fontWeight:600 }}>{f.label}</span>
            <select value={f.value} onChange={e=>f.set(e.target.value)} style={{ padding:"8px 12px", borderRadius:8, border:"1.5px solid #E2E8F0", fontSize:13, outline:"none", fontFamily:"'DM Sans',sans-serif", color:"#0A2342", background:"#fff" }}>
              {f.opts.map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
        ))}
        <span style={{ color:"#64748B", fontSize:13 }}>{filtered.length} records</span>
      </div>

      <div style={{ background:"#fff", borderRadius:12, overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#F8FAFC", borderBottom:"2px solid #E2E8F0" }}>
              {["Deviation ID","Contract No.","Product","Branch","Rule","Reviewer","Action","Date & Time",""].map(h=>(
                <th key={h} style={{ padding:"12px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:"#64748B", textTransform:"uppercase", letterSpacing:0.7, whiteSpace:"nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((d,i)=>(
              <>
                <tr key={d.id} style={{ borderBottom:"1px solid #F1F5F9", background:expanded===d.id?"#EFF6FF":i%2===0?"#fff":"#FAFBFC", cursor:"pointer" }}
                  onMouseEnter={e=>{ if(expanded!==d.id) e.currentTarget.style.background="#EFF6FF"; }}
                  onMouseLeave={e=>{ if(expanded!==d.id) e.currentTarget.style.background=i%2===0?"#fff":"#FAFBFC"; }}>
                  <td style={{ padding:"12px 14px", fontSize:13, color:"#2563EB", fontWeight:700 }}>{d.id}</td>
                  <td style={{ padding:"12px 14px", fontSize:11, color:"#0A2342", fontFamily:"monospace", fontWeight:600 }}>{d.contractNo}</td>
                  <td style={{ padding:"12px 14px", fontSize:13, color:"#334155" }}>{d.product}</td>
                  <td style={{ padding:"12px 14px", fontSize:13, color:"#64748B" }}>{d.branch}</td>
                  <td style={{ padding:"12px 14px" }}><span style={{ background:"#EFF6FF", color:"#1D4ED8", fontSize:12, fontWeight:700, padding:"3px 8px", borderRadius:6 }}>R{d.ruleId}</span></td>
                  <td style={{ padding:"12px 14px", fontSize:13, color:"#334155" }}>{d.reviewer}</td>
                  <td style={{ padding:"12px 14px" }}><ActionBadge a={d.action} /></td>
                  <td style={{ padding:"12px 14px", fontSize:12, color:"#64748B" }}>{d.actionDate}</td>
                  <td style={{ padding:"12px 14px" }}>
                    <button onClick={()=>setExpanded(expanded===d.id?null:d.id)} style={{ background:"#EFF6FF", color:"#1D4ED8", border:"none", borderRadius:6, padding:"5px 12px", fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
                      {expanded===d.id?"▲ Hide":"▼ Details"}
                    </button>
                  </td>
                </tr>
                {expanded===d.id && (
                  <tr key={d.id+"-exp"} style={{ background:"#F0F6FF", borderBottom:"1px solid #E2E8F0" }}>
                    <td colSpan={9} style={{ padding:"0 16px 18px 48px" }}>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, paddingTop:14 }}>
                        <div style={{ background:"#fff", borderRadius:10, padding:14, border:"1px solid #E2E8F0", boxShadow:"0 1px 3px rgba(0,0,0,0.04)" }}>
                          <div style={{ fontSize:11, color:"#2563EB", fontWeight:700, textTransform:"uppercase", letterSpacing:0.8, marginBottom:8 }}>Reviewer's Note</div>
                          <p style={{ margin:0, fontSize:13, color:"#64748B", lineHeight:1.7, fontStyle:"italic" }}>"{d.approverNote}"</p>
                        </div>
                        <div style={{ background:"#fff", borderRadius:10, padding:14, border:"1px solid #E2E8F0", boxShadow:"0 1px 3px rgba(0,0,0,0.04)" }}>
                          <div style={{ fontSize:11, color:"#2563EB", fontWeight:700, textTransform:"uppercase", letterSpacing:0.8, marginBottom:8 }}>Approver's Remark</div>
                          <p style={{ margin:0, fontSize:13, color:"#64748B", lineHeight:1.7, fontStyle:"italic" }}>"{d.approverNote}"</p>
                          <div style={{ marginTop:10, display:"flex", gap:14 }}>
                            <div style={{ fontSize:11, color:"#94A3B8" }}>By: <span style={{ color:"#2563EB", fontWeight:700 }}>{d.approver}</span></div>
                            <div style={{ fontSize:11, color:"#94A3B8" }}>On: <span style={{ color:"#64748B" }}>{d.actionDate}</span></div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
        {filtered.length===0 && <div style={{ padding:48, textAlign:"center", color:"#94A3B8", fontSize:14 }}>No records match the current filters.</div>}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// ROOT APP — UNIFIED ROUTER
// ══════════════════════════════════════════════════════════════════
export default function RBICompliancePortal() {
  const [activeRole, setActiveRole] = useState("reviewer");
  const [activePage, setActivePage] = useState("list");
  const [selectedDeviation, setSelectedDeviation] = useState(null);

  const handleSelectDeviation = (d) => { setSelectedDeviation(d); setActivePage("detail"); };
  const handleBackToList = () => { setActivePage("list"); };

  return (
    <div style={{ margin: 0, padding: 0, width: '100vw', height: '100vh', overflowY: 'auto', overflowX: 'hidden', scrollBehavior: 'smooth' }}>
      <GlobalNav
        activeRole={activeRole} setActiveRole={(r) => { setActiveRole(r); setSelectedDeviation(null); setActivePage(ROLES[r].tabs[0].id); }}
        activePage={activePage} setActivePage={setActivePage}
        selectedDeviation={selectedDeviation}
      />
      {activePage === "list"     && <DeviationListView onSelectDeviation={handleSelectDeviation} />}
      {activePage === "detail"   && selectedDeviation && <DeviationDetailView deviation={selectedDeviation} onBack={handleBackToList} />}
      {activePage === "approval" && <ApprovalDetailPage />}
      {activePage === "history"  && <ApprovalHistoryPage />}
    </div>
  );
}
