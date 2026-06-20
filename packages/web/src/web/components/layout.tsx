import type { ReactNode } from "react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { Nav } from "./nav";
import { Footer } from "./footer";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location]);

  return (
    <div className="min-h-screen bg-paper">
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
