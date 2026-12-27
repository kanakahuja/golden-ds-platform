import { Activity, ArrowUpRight, BookOpenCheck, ClipboardList, Database, FileSearch, Layers3, Settings2, Users } from 'lucide-react';

const navigation = [
  { label: 'Overview', icon: Activity, active: true },
  { label: 'Discovery', icon: FileSearch },
  { label: 'Allotments', icon: ClipboardList },
  { label: 'Reviews', icon: BookOpenCheck },
  { label: 'Golden Dataset', icon: Database },
  { label: 'DS & Benchmarking', icon: Layers3 },
  { label: 'Team & Access', icon: Users },
];

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">G</div><div><strong>Golden Dataset</strong><span>AI Grader+ workspace</span></div></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>{navigation.map(({ label, icon: Icon, active }) => <a className={active ? 'nav-item active' : 'nav-item'} href="#" key={label}><Icon size={17}/><span>{label}</span>{active && <span className="active-dot"/>}</a>)}</nav>
        <div className="sidebar-bottom"><a className="nav-item" href="#"><Settings2 size={17}/><span>Settings</span></a><div className="profile"><div className="avatar">PM</div><div><strong>Product workspace</strong><span>Administrator setup pending</span></div></div></div>
      </aside>
      <main className="main-content">
        <header className="topbar"><div><span className="eyebrow">WORKSPACE / OVERVIEW</span><h1>Good afternoon</h1><p>Your Golden Dataset workspace is being set up.</p></div><button className="cohort-switch">All cohorts <span>⌄</span></button></header>
        <section className="welcome-card"><div><span className="pill">PROJECT FOUNDATION</span><h2>Your Golden Dataset, in one place.</h2><p>Manage discovery, SME evaluation, reviews and AI benchmarking across Foundation and UPSC.</p><button className="primary-button">Explore workspace <ArrowUpRight size={16}/></button></div><div className="welcome-art"><div className="art-card art-card-back"><Layers3 size={24}/><span>Iterations</span></div><div className="art-card art-card-front"><Database size={27}/><strong>Golden Dataset</strong><span>Central repository</span></div></div></section>
        <section className="section-heading"><div><h2>Workspace modules</h2><p>These areas will become available as we build each workflow.</p></div><span className="muted-tag">Foundation phase</span></section>
        <div className="module-grid">
          {[['Discovery','Find and validate tests and student copies.','01',FileSearch],['Allotments','Manage copy assignments and SME workload.','02',ClipboardList],['Reviews','Review evaluations, feedback and rework.','03',BookOpenCheck],['Golden Dataset','Browse approved and versioned copies.','04',Database],['DS & Benchmarking','Compare AI iterations against ground truth.','05',Layers3],['Team & Access','Manage roles, permissions and workspace access.','06',Users]].map(([title,desc,num,Icon]) => { const I = Icon as typeof FileSearch; return <article className="module-card" key={String(title)}><div className="module-top"><span className="module-icon"><I size={19}/></span><span className="module-number">{String(num)}</span></div><h3>{String(title)}</h3><p>{String(desc)}</p><span className="coming-soon">Planned module</span></article>; })}
        </div>
        <footer>Golden Dataset Platform <span>·</span> Initial foundation build</footer>
      </main>
    </div>
  );
}
