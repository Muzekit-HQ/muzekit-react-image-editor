import MuzekitEditor from "./components/MuzekitEditor.jsx";
import { Icon } from "./icons.jsx";

// Your app around the editor: a sidebar and an editor that fills the rest of
// the screen. The links are placeholders; the editor fills the box it is given.
const NAV = [
  { icon: "home", label: "Home" },
  { icon: "designs", label: "Designs", current: true },
  { icon: "templates", label: "Templates" },
  { icon: "brand", label: "Brand kit" },
  { icon: "uploads", label: "Uploads" },
];

const PROJECTS = [
  { label: "Spring campaign", color: "#f97316" },
  { label: "Product launch", color: "#6366f1" },
  { label: "Social posts", color: "#14b8a6" },
];

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <a className="workspace" href="#">
          <span className="logo" aria-hidden="true" />
          <span className="workspace-name">Your app</span>
          <Icon name="switch" size={14} />
        </a>

        <label className="search">
          <Icon name="search" size={15} />
          <input type="search" placeholder="Search" aria-label="Search" />
          <kbd>⌘K</kbd>
        </label>

        <nav className="nav" aria-label="Main">
          {NAV.map((item) => (
            <a key={item.label} href="#" className="nav-link" aria-current={item.current ? "page" : undefined}>
              <Icon name={item.icon} />
              <span className="label">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="section">
          <div className="section-title">
            Projects
            <button type="button" className="icon-button" aria-label="New project">
              <Icon name="plus" size={14} />
            </button>
          </div>
          {PROJECTS.map((p) => (
            <a key={p.label} href="#" className="nav-link">
              <span className="dot" style={{ background: p.color }} />
              {p.label}
            </a>
          ))}
        </div>

        <div className="sidebar-foot">
          <a href="#" className="nav-link">
            <Icon name="settings" />
            <span className="label">Settings</span>
          </a>
          <a href="#" className="nav-link">
            <Icon name="help" />
            <span className="label">Help</span>
          </a>
          <div className="user">
            <span className="avatar" aria-hidden="true">
              DU
            </span>
            <span className="user-text">
              <span className="user-name">Demo User</span>
              <span className="user-email">demo@example.com</span>
            </span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#">Designs</a>
            <Icon name="chevron" size={14} />
            <span aria-current="page">New design</span>
          </nav>
          <div className="topbar-actions">
            <a href="#" className="button">
              Share
            </a>
          </div>
        </header>
        <div className="editor">
          <MuzekitEditor />
        </div>
      </main>
    </div>
  );
}
