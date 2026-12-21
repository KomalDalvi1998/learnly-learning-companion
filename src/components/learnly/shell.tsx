import { useState, type ReactNode } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";
import {
  Sun,
  BookOpen,
  Route,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardCheck,
  LibraryBig,
  Compass,
  UserRound,
  Settings,
  CircleHelp,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { brand } from "@/lib/learnly/config";
import { useDemo } from "@/lib/learnly/store";
import portrait from "@/assets/child-portrait.jpg";
import { Footer } from "./shared";
import { AgeExplorer } from "./age-explorer";
import { ResourceShelf } from "./resource-shelf";
const nav = [
  { label: "Today", to: "/today", Icon: Sun },
  { label: "Learn", to: "/learn", Icon: BookOpen },
  { label: "Learning Path", to: "/learning-path", Icon: Route },
  { label: "Plan", to: "/plan", Icon: CalendarDays },
  { label: "Progress", to: "/progress", Icon: ChartNoAxesCombined },
  { label: "Assessments", to: "/assessments", Icon: ClipboardCheck },
  { label: "Library", to: "/library", Icon: LibraryBig },
  { label: "AI Learning Co-Pilot", to: "/ai", Icon: Compass },
] as const;
export function ChildAvatar({ className = "avatar" }: { className?: string }) {
  const { child, demoMode } = useDemo();
  return demoMode && child.id === "anvi" ? (
    <img className={className} src={portrait} alt="Anvi demo portrait" width={70} height={70} />
  ) : (
    <span className={`${className} profile-initial`}>{(child.name[0] ?? "L").toUpperCase()}</span>
  );
}
function parentInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "P";
  if (parts.length === 1) return (parts[0]?.[0] ?? "P").toUpperCase();
  return `${parts[0]?.[0] ?? ""}${parts[parts.length - 1]?.[0] ?? ""}`.toUpperCase();
}
export function AppShell({ children }: { children: ReactNode }) {
  const {
    child,
    children: family,
    setSelectedId,
    notifications,
    setNotifications,
    parentName,
    demoMode,
  } = useDemo();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [mobile, setMobile] = useState(false);
  const [panel, setPanel] = useState("");
  const [query, setQuery] = useState("");
  const active = (to: string) =>
    pathname === to ||
    (to === "/today" && pathname === "/") ||
    (to !== "/today" && pathname.startsWith(to + "/"));
  const current = nav.find((n) => active(n.to));
  return (
    <>
      {mobile && <div className="mobile-scrim" onClick={() => setMobile(false)} />}
      <aside className={`app-sidebar ${mobile ? "mobile-open" : ""}`}>
        <Link to="/today" className="wordmark" onClick={() => setMobile(false)}>
          <BookOpen />
          {brand.name}
          <span className="text-primary text-lg">.</span>
        </Link>
        <div className="nav-caption">Your learning space</div>
        <nav>
          {nav.map(({ label, to, Icon }) => (
            <Link
              key={to}
              to={to}
              className={`nav-item ${active(to) ? "active" : ""}`}
              onClick={() => setMobile(false)}
            >
              <Icon />
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-divider" />
        <nav>
          <Link
            to="/child-profile"
            className={`nav-item ${active("/child-profile") ? "active" : ""}`}
            onClick={() => setMobile(false)}
          >
            <UserRound />
            Child Profile
          </Link>
          <Link
            to="/settings"
            className={`nav-item ${active("/settings") ? "active" : ""}`}
            onClick={() => setMobile(false)}
          >
            <Settings />
            Settings
          </Link>
        </nav>
        <div className="sidebar-bottom">
          <Button variant="ghost" className="nav-item" onClick={() => setPanel("help")}>
            <CircleHelp />
            Help & Support
          </Button>
          <Button variant="ghost" className="nav-item" onClick={() => setPanel("logout")}>
            <LogOut />
            Log Out
          </Button>
          <div className="sidebar-note">
            <ShieldCheck /> A little space for a lot of growth.
          </div>
        </div>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <Button
            className="mobile-menu-button"
            size="icon"
            variant="ghost"
            aria-label="Open navigation"
            onClick={() => setMobile(true)}
          >
            <Menu />
          </Button>
          <form
            className="global-search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/search", search: { q: query } });
            }}
          >
            <Search />
            <input
              aria-label="Global search"
              placeholder={`Search ${current?.label === "Library" ? "resources, stories & printables" : "activities, skills & resources"}...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span className="search-key">⌘ K</span>
          </form>
          <div className="header-right">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              aria-label="Notifications"
              onClick={() => setPanel("notifications")}
            >
              <Bell />
              {notifications.length > 0 && <span className="notification-dot" />}
            </Button>
            <span className="header-separator" />
            <div className="header-person">
              <ChildAvatar />
              <select
                aria-label="Selected child"
                value={child.id || (family.length === 0 ? "add" : "")}
                onChange={(e) =>
                  e.target.value === "add"
                    ? navigate({ to: "/add-child" })
                    : setSelectedId(e.target.value)
                }
              >
                {family.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
                <option value="add">{family.length ? "+ Add child" : "+ Add your first child"}</option>
              </select>
            </div>
            <span className="header-separator" />
            <Button
              variant="ghost"
              className="header-person parent"
              onClick={() => setPanel("profile")}
            >
              <span className="avatar parent-avatar">{parentInitials(parentName)}</span>
              <span className="parent-name">{parentName}</span>
              <ChevronDown size={12} />
            </Button>
          </div>
        </header>
        <main className="page-content">
          {![
            "/today",
            "/",
            "/welcome",
            "/family-setup",
            "/add-child",
            "/complete",
            "/notifications",
          ].includes(pathname) && <AgeExplorer />}
          {children}
          {[
            /^\/learn(?:\/|$)/,
            /^\/learning-path/,
            /^\/assessments/,
            /^\/ai(?!\/create)/,
            /^\/plan/,
            /^\/progress/,
          ].some((p) => p.test(pathname)) && (
            <ResourceShelf
              subject={
                pathname.includes("/subject/") || pathname.includes("/skill/")
                  ? ({
                      language: "Language",
                      math: "Math",
                      science: "Science",
                      creativity: "Creativity",
                      movement: "Movement",
                      "life-skills": "Life Skills",
                    }[pathname.split("/").at(-1) ?? ""] ?? undefined)
                  : undefined
              }
            />
          )}
          <Footer />
        </main>
      </div>
      <nav className="mobile-bottom">
        {nav
          .filter((n) => ["/today", "/learn", "/plan", "/progress", "/ai"].includes(n.to))
          .map(({ to, label, Icon }) => (
            <Link key={to} to={to} className={active(to) ? "active" : ""}>
              <Icon />
              {label === "AI Learning Co-Pilot" ? "Co-Pilot" : label}
            </Link>
          ))}
      </nav>
      <Dialog
        open={!!panel}
        onOpenChange={(open) => {
          if (!open) setPanel("");
        }}
      >
        <DialogContent>
          <DialogTitle>
            {panel === "notifications"
              ? "Your notifications"
              : panel === "profile"
                ? "Your account"
                : panel === "logout"
                  ? demoMode
                    ? "Leave the demo workspace?"
                    : "Sign out of Learnly?"
                  : "A little support, when you need it"}
          </DialogTitle>
          <DialogDescription>
            {panel === "notifications"
              ? "Useful updates for your family’s learning."
              : panel === "logout"
                ? demoMode
                  ? "This is a demo workspace. Changes last for this visit only."
                  : "Your saved profiles, plans, and learning records stay safely stored in your account."
                : demoMode
                  ? "You’re exploring a parent-led learning workspace with example family data."
                  : "Parent-led early learning and homeschooling planner."}
          </DialogDescription>
          {panel === "notifications" ? (
            <>
              {notifications.map((n, i) => (
                <div className="record-row" key={n}>
                  <Bell size={16} />
                  <p className="grow">{n}</p>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Dismiss notification"
                    onClick={() => setNotifications((ns) => ns.filter((_, j) => i !== j))}
                  >
                    <X />
                  </Button>
                </div>
              ))}
              {!notifications.length && <p className="page-subtitle">You’re all caught up.</p>}
            </>
          ) : panel === "logout" ? (
            
<Button
  onClick={async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign out failed:", error.message);
      return;
    }

    setPanel("");
    navigate({ to: "/login", replace: true });
  }}
>
  {demoMode ? "Leave workspace" : "Sign out"}

</Button>

          ) : (
            <div className="action-row">
              <Button asChild>
                <Link to="/settings" onClick={() => setPanel("")}>
                  Account settings
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/welcome" onClick={() => setPanel("")}>
                  Family setup
                </Link>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
