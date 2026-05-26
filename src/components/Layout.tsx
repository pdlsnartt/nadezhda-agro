import type { PropsWithChildren } from "react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout({ children }: PropsWithChildren) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="bg-page min-h-screen text-primary transition-colors duration-300">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
