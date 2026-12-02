import { FileText, Users, Wallet, Code2, ShieldCheck, FolderOpen } from "lucide-react";

export default function Sidebar({ activeDepartment, onDepartmentChange, departments }) {
  const items = [
    { label: "All Documents", value: "All", icon: FolderOpen },
    ...departments.map((department) => ({
      label: department,
      value: department,
      icon: department === "HR" ? Users : department === "Finance" ? Wallet : Code2,
    })),
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><FileText size={23} /></div>
        <div><strong>Document</strong><span>Portal</span></div>
      </div>
      <div className="nav-label">WORKSPACE</div>
      <nav className="side-nav">
        {items.map(({ label, value, icon: Icon }) => (
          <button key={value} className={`nav-item ${activeDepartment === value ? "active" : ""}`}
            onClick={() => onDepartmentChange(value)}>
            <Icon size={18} /><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <ShieldCheck size={20} />
        <div><strong>Private workspace</strong><span>Demo environment</span></div>
      </div>
    </aside>
  );
}
