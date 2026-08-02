import { Link, useLocation } from "wouter";
import { BookOpen, Home, Activity, BrainCircuit, GraduationCap, BookMarked } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/home",      icon: Home,         label: "Home" },
  { href: "/bds-years", icon: BookMarked,   label: "BDS" },
  { href: "/neet-mds",  icon: GraduationCap,label: "NEET" },
  { href: "/ai-tutor",  icon: BrainCircuit, label: "AI" },
  { href: "/progress",  icon: Activity,     label: "Progress" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50 px-2 py-2 pb-safe">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div
                className="flex flex-col items-center p-2 cursor-pointer"
                data-testid={`bottom-nav-${item.label.toLowerCase()}`}
              >
                <div
                  className={cn(
                    "p-2 rounded-full mb-1 transition-colors",
                    isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                <span
                  className={cn(
                    "text-[10px] font-medium",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
