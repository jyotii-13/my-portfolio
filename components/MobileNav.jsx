"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function MobileNav({ sections }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-nav">
      <button
        className="mobile-nav-button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav className="mobile-nav-menu" aria-label="Sections">
          {sections.map((s) => (
            <Link key={s.id} href={"#" + s.id} className="mobile-nav-link" onClick={() => setOpen(false)}>
              {s.title}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
