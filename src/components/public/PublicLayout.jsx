"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Leaf, Menu, ShoppingBasket, X } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { toast } from "sonner";
import { OPEN_CHAT_EVENT } from "@/components/chatbot/chatbot";

function Brand({ inverse = false }) {
  return (
    <Link href="/" className={`brand ${inverse ? "brand-inverse" : ""}`} aria-label="KrishiHaat home">
      <span className="brand-mark"><Leaf size={21} strokeWidth={2.4} /></span>
      <span>Krishi<span>Haat</span></span>
    </Link>
  );
}

export default function PublicLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const user = session?.user;

  useEffect(() => {
    function close(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const role = user?.role || "user";
  const dashboard = role === "admin" ? "/dashboard/admin" : role === "operator" ? "/dashboard/operator" : "/dashboard/user";
  async function logout() {
    try {
      const result = await signOut();
      if (result?.error) throw new Error(result.error.message || "Could not log out.");
      toast.success("You’re logged out.");
      router.push("/login");
    } catch (error) {
      toast.error(error.message || "Could not log out.");
    }
  }

  return (
    <div className="site-shell">
      <header className="public-header">
        <nav className="nav container" aria-label="Main navigation">
          <Brand />
          <button className="mobile-menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-content ${menuOpen ? "nav-content-open" : ""}`}>
            <div className="nav-links">
              {[
                ["/", "Home"],
                ["/batches", "Harvest Batches"],
                ["/about", "About"],
              ].map(([href, label]) => (
                <Link key={href} href={href} onClick={() => setMenuOpen(false)} className={pathname === href || (href === "/batches" && pathname.startsWith("/batches/")) ? "active" : ""}>{label}</Link>
              ))}
              <button type="button" onClick={() => { setMenuOpen(false); window.dispatchEvent(new Event(OPEN_CHAT_EVENT)); }}>AI Assistant</button>
            </div>
            <div className="nav-actions">
              {user ? (
                <div className="profile-menu" ref={profileRef}>
                  <button className="profile-trigger" type="button" onClick={() => setProfileOpen((value) => !value)} aria-expanded={profileOpen}>
                    {user.image ? <img src={user.image} alt="" /> : <span>{user.name?.[0] || "K"}</span>}
                  </button>
                  {profileOpen && (
                    <div className="profile-dropdown">
                      <strong>{user.name || "KrishiHaat User"}</strong>
                      <span className="role-badge">{role}</span>
                      <Link href={dashboard}>Dashboard</Link>
                      <Link href="/dashboard/profile">Profile</Link>
                      <button type="button" onClick={logout}>Log out</button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link className="button button-ghost" href="/login">Log in</Link>
                  <Link className="button button-primary" href="/register"><ShoppingBasket size={17} /> Register</Link>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>
      <main className="public-main">{children}</main>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Brand inverse />
            <p className="footer-tagline">Fresh harvest. Fair returns. Directly from the hands that grow it.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/batches">Harvest Batches</Link>
            <Link href="/about">How it works</Link>
          </div>
          <div>
            <h3>Crop categories</h3>
            <span>Fruit</span><span>Vegetable</span><span>Rice &amp; Grain</span><span>Honey &amp; Dairy</span>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="mailto:hello@krishihaat.test">hello@krishihaat.test</a>
            <a href="tel:+8801700000000">+880 1700-000000</a>
            <span>Dhaka, Bangladesh</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} KrishiHaat. All rights reserved.</span>
          <div className="social-links"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="X">X</a></div>
        </div>
      </footer>
    </div>
  );
}
