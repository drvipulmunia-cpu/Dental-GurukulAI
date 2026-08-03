import { Link, useLocation } from "wouter";
import { BookOpen, Home, Activity, BrainCircuit, GraduationCap, Flame, Star, Mic, ClipboardList, BookMarked } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/context/UserContext";
import { useProgress } from "@/hooks/useProgress";
import { Progress } from "@/components/ui/progress";

const navItems: { href: string; icon: React.ElementType; label: string; badge?: string }[] = [
  { href: "/home",                                   icon: Home,          label: "Home" },
  { href: "/subjects",                               icon: BookOpen,      label: "Subjects" },
  { href: "/bds-years",                              icon: BookMarked,    label: "BDS Years" },
  { href: "/subjects/oral-surgery",                  icon: Star,          label: "Oral Surgery",         badge: "New" },
  { href: "/subjects/pharmacology",                  icon: Star,          label: "Pharmacology",          badge: "New" },
  { href: "/subjects/anatomy",                       icon: Star,          label: "Anatomy",               badge: "New" },
  { href: "/subjects/biochemistry",                  icon: Star,          label: "Biochemistry",          badge: "New" },
  { href: "/subjects/physiology",                    icon: Star,          label: "Physiology",            badge: "New" },
  { href: "/subjects/general-surgery",               icon: Star,          label: "General Surgery",       badge: "New" },
  { href: "/subjects/orthodontics",                  icon: Star,          label: "Orthodontics",          badge: "New" },
  { href: "/subjects/prosthodontics",                icon: Star,          label: "Prosthodontics",        badge: "New" },
  { href: "/subjects/pedodontics",                   icon: Star,          label: "Paediatric Dentistry",  badge: "New" },
  { href: "/subjects/pathology",                     icon: Star,          label: "Pathology",             badge: "New" },
  { href: "/subjects/oral-radiology",                icon: Star,          label: "Oral Radiology",        badge: "New" },
  { href: "/subjects/oral-diagnosis",                icon: Star,          label: "Oral Medicine",         badge: "New" },
  { href: "/subjects/periodontology",                icon: Star,          label: "Periodontology",        badge: "New" },
  { href: "/neet-mds",                               icon: GraduationCap, label: "NEET MDS" },
  { href: "/subject-test",                           icon: ClipboardList, label: "Subject Tests" },
  { href: "/ai-tutor",                               icon: BrainCircuit,  label: "AI Tutor" },
  { href: "/viva",                                   icon: Mic,           label: "Viva Session" },
  { href: "/progress",                               icon: Activity,      label: "Progress" },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const AVATAR_COLORS = [
  "bg-blue-500", "bg-violet-500", "bg-green-500",
  "bg-amber-500", "bg-rose-500", "bg-indigo-500",
];

function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function Sidebar() {
  const [location] = useLocation();
  const { user } = useUser();
  const { streak, xp } = useProgress();

  const level = Math.floor(xp / 500) + 1;
  const xpInLevel = xp % 500;
  const xpPct = Math.round((xpInLevel / 500) * 100);
  const xpToNext = 500 - xpInLevel;

  const name = user?.name || "Student";
  const initials = getInitials(name);
  const avatarColor = getAvatarColor(name);

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-border min-h-screen sticky top-0">
      {/* Logo */}
      <div className="p-5 flex items-center gap-2.5 border-b border-border">
        <div className="bg-primary/10 p-2 rounded-lg">
          <GraduationCap className="w-6 h-6 text-primary" />
        </div>
        <div>
          <span className="font-bold text-lg text-foreground leading-tight block">DentalGurukul</span>
          <span className="text-[10px] text-muted-foreground font-medium tracking-wide uppercase">AI Learning</span>
        </div>
      </div>

      {/* User Card */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex items-center gap-3 mb-3">
          <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0", avatarColor)}>
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm text-foreground truncate">{name}</p>
            <p className="text-xs text-muted-foreground truncate">
              {user?.examGoal ? user.examGoal : user?.year ? user.year : "BDS Student"}
            </p>
          </div>
        </div>

        {/* XP Level Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-primary">Level {level}</span>
            <span className="text-xs text-muted-foreground">{xpToNext} XP to next</span>
          </div>
          <Progress value={xpPct} className="h-1.5" />
        </div>

        {/* Streak + XP badges */}
        <div className="flex gap-2 mt-3">
          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 flex-1 justify-center">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-xs font-bold text-amber-700">{streak}d</span>
          </div>
          <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 rounded-lg px-2.5 py-1.5 flex-1 justify-center">
            <Star className="w-3.5 h-3.5 text-blue-500" />
            <span className="text-xs font-bold text-blue-700">{xp} XP</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 space-y-0.5">
        {navItems.map((item) => {
          const isActive = location.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all cursor-pointer text-sm",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-gray-100 hover:text-foreground"
                )}
                data-testid={`nav-${item.label.toLowerCase().replace(/ /g, "-")}`}
              >
                <item.icon className={cn("w-4.5 h-4.5 shrink-0", isActive ? "text-primary-foreground" : "")} style={{ width: "1.125rem", height: "1.125rem" }} />
                {item.label}
                {item.badge && (
                  <span className="ml-auto text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-semibold">{item.badge}</span>
                )}
                {item.href === "/viva" && !item.badge && (
                  <span className="ml-auto text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-full font-semibold">New</span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="bg-gradient-to-r from-violet-50 to-blue-50 border border-violet-100 rounded-xl p-3">
          <p className="text-xs font-semibold text-violet-800">DentalGurukul AI</p>
          <p className="text-[11px] text-violet-600 mt-0.5">3 subjects · 30 topics · AI Mentor</p>
        </div>
      </div>
    </aside>
  );
}
