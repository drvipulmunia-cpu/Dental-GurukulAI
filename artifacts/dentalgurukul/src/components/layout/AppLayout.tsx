import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { useUser } from "@/context/UserContext";
import { useLocation } from "wouter";
import { useEffect } from "react";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!loading && !user && location !== "/" && location !== "/login" && location !== "/signup") {
      setLocation("/login");
    }
  }, [user, loading, location, setLocation]);

  if (loading) return null;

  const isPublicRoute = location === "/" || location === "/login" || location === "/signup";
  const isOnboarding = location === "/onboarding";

  if (isPublicRoute || isOnboarding) {
    return <div className="min-h-screen bg-background">{children}</div>;
  }

  return (
    <div className="min-h-[100dvh] flex bg-gray-50/50">
      <Sidebar />
      <main className="flex-1 w-full max-w-full pb-20 md:pb-0 relative min-h-screen">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
