"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/lib/data";
const links = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"], ["/experience", "Experience"], ["/skills", "Skills"], ["/achievements", "Achievements"], ["/contact", "Contact"]];
export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand">{profile.name}</Link>
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([href, label]) => (
            <li key={href}><Link href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}>{label}</Link></li>
          ))}
        </ul>
        <ThemeToggle />
        <button className="icon-btn menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
    </nav>
  );
}
