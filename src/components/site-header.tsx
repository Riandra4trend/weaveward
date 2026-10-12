"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Arrow, Brand } from "./site-ui";
const links = [{ href: "/services", label: "Services" }, { href: "/work", label: "Our work" }, { href: "/industries", label: "Industries" }, { href: "/blog", label: "Articles" }, { href: "/about", label: "About" }];
export function SiteHeader() {
  const pathname = usePathname(); const [open, setOpen] = useState(false); const close = () => setOpen(false);
  return <header className="site-header"><div className="container header-inner"><Link href="/" className="brand-link" aria-label="Weaveward home" onClick={close}><Brand /></Link><button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}><span aria-hidden="true" /><span aria-hidden="true" /></button><nav className={`site-nav${open ? " is-open" : ""}`} id="site-navigation" aria-label="Main navigation">{links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname.startsWith(link.href) ? "page" : undefined} onClick={close}>{link.label}</Link>)}<Link className="button button-primary nav-cta" href="/contact" onClick={close}>Let’s talk <Arrow /></Link></nav></div></header>;
}
