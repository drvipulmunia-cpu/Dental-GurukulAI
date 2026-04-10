import { Link, useLocation } from "wouter";
import { BookOpen, Home, Activity, BrainCircuit, GraduationCap, ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/subjects", icon: BookOpen, label: "Subjects" },
  { href: "/tests", icon: ClipboardList, label: "Tests" },
  { href: "/ai-tutor", icon: BrainCircuit, label: "AI Tutor" },
  { href: "/progress", icon: Activity, label: "Progress" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-border min-h-screen sticky top-0">
      <div className="p-6 flex items-center gap-2">
        <div className="bg-primary/10 p-2 rounded-lg">
          <GraduationCap className="w-6 h-6 text-primary" />
        </div>
        <span className="font-bold text-xl text-foreground">DentalGurukul</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-muted rounded-lg p-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-muted-foreground">Pro Access</span>
            <span className="text-sm font-medium text-foreground">Active</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
