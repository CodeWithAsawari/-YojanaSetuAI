import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Bell,
  Bot,
  ChevronDown,
  CircleHelp,
  FileCheck2,
  Files,
  LayoutDashboard,
  Landmark,
  Menu,
  Search,
  Settings2,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navigation = [
  { label: "Overview", to: "/dashboard", icon: LayoutDashboard },
  { label: "Find schemes", to: "/schemes", icon: Search },
  { label: "My profile", to: "/profile", icon: UserRound },
  { label: "Eligibility", to: "/eligibility", icon: ShieldCheck },
  { label: "Documents", to: "/documents", icon: Files },
  { label: "Applications", to: "/applications", icon: FileCheck2 },
  { label: "AI assistant", to: "/assistant", icon: Bot },
];

const pageTitles = {
  "/dashboard": "Overview",
  "/schemes": "Find schemes",
  "/profile": "My profile",
  "/eligibility": "Eligibility",
  "/documents": "Documents",
  "/applications": "Applications",
  "/assistant": "AI assistant",
};

export default function AppLayout({ context }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const location = useLocation();
  const title = location.pathname.startsWith("/schemes/")
    ? "Scheme details"
    : pageTitles[location.pathname] ?? "YojanaSetu";
  const initial = context.profile.fullName?.trim()?.charAt(0)?.toUpperCase() || "C";

  return (
    <div className="app-frame">
      {sidebarOpen && (
        <button
          aria-label="Close navigation"
          className="sidebar-scrim"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <Link
            className="brand-home-link"
            to="/dashboard"
            onClick={() => setSidebarOpen(false)}
          >
            <span className="brand-mark"><Landmark size={21} strokeWidth={2.1} /></span>
            <span className="brand-copy">
              <strong>YojanaSetu<span> AI</span></strong>
              <small>Benefits, made simpler</small>
            </span>
          </Link>
          <button
            aria-label="Close navigation"
            className="icon-button sidebar-close"
            onClick={() => {
              setSidebarOpen(false);
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-scroll">
          <p className="nav-label">Workspace</p>
          <nav aria-label="Main navigation" className="side-nav">
            {navigation.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                aria-label={label}
                className={({ isActive }) => `side-link${isActive ? " active" : ""}`}
                to={to}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{label}</span>
                {to === "/assistant" && <span className="nav-new">NEW</span>}
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-note">
            <span className="note-icon"><CircleHelp size={17} /></span>
            <strong>Here to help</strong>
            <p>Get a clear, simple guide to using YojanaSetu.</p>
            <Link to="/assistant" onClick={() => setSidebarOpen(false)}>
              Ask the assistant <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="privacy-note"><ShieldCheck size={15} /> Your information stays in this session</div>
          <Link className="settings-link" to="/profile" onClick={() => setSidebarOpen(false)}>
            <Settings2 size={17} /> Profile settings
          </Link>
          <Link className="sidebar-home" to="/">
            <Activity size={15} /> About YojanaSetu
          </Link>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-leading">
            <button
              aria-label="Open navigation"
              className="icon-button menu-trigger"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              <span>YojanaSetu</span>
              <span className="breadcrumb-slash">/</span>
              <strong>{title}</strong>
            </div>
          </div>
          <div className="topbar-actions">
            <span className="session-label"><span /> Session workspace</span>
            <div className="notification-wrap">
              <button
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                className={`icon-button notification-button${notificationsOpen ? " selected" : ""}`}
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <Bell size={18} />
              </button>
              {notificationsOpen && (
                <div className="notification-popover">
                  <strong>You’re all caught up</strong>
                  <p>Updates about your activity will appear here.</p>
                </div>
              )}
            </div>
            <Link className="profile-chip" to="/profile" aria-label="Open your profile">
              <span className="avatar">{initial}</span>
              <span className="profile-chip-name">{context.profile.fullName || "Your profile"}</span>
              <ChevronDown size={14} />
            </Link>
          </div>
        </header>
        <main className="workspace">
          <Outlet context={context} />
          <footer className="workspace-footer">
            <span>© {new Date().getFullYear()} YojanaSetu AI</span>
            <span>Informational support · Final decisions rest with the relevant authority</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
