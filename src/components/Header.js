"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import globe from "@/images/globe.webp";
import { pages, site } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState(null);
  const button = useRef(null);
  // The menu belongs to the page it was opened on, so moving page closes it.
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <Image src={globe} alt="" width={52} height={42} priority />
          <span>{site.name}</span>
        </Link>
        <button
          ref={button}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-nav" aria-label="Main" data-open={open}>
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              aria-current={pathname === p.href ? "page" : undefined}
              onClick={() => setOpenOn(null)}
            >
              {p.label}
            </Link>
          ))}
        </nav>
        <a className="header-phone" href={`tel:${site.phone}`}>
          <Icon name="phone" />
          {site.phoneLabel}
        </a>
      </div>
    </header>
  );
}
