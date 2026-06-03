"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

interface NavLink {
  href: string;
  label: string;
}

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar(): React.JSX.Element {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] transition-all duration-300 ${
          scrolled
            ? "bg-zinc-950/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20"
            : "bg-zinc-950/100 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <nav className="mx-auto h-full px-6 flex items-center gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-baseline hover:opacity-75 transition-opacity shrink-0">
            <span className="font-bold text-xl tracking-widest uppercase text-white">ZINC</span>
            <span className="font-light text-xl tracking-widest uppercase text-zinc-400 ml-1.5">STORE</span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1 flex-1">
            {navLinks.map(({ href, label }: NavLink) => {
              const isActive: boolean = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`relative flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-sm font-mono transition-all duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {label}
                    {isActive && (
                      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-white" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-2 ml-auto">
            <a
              href="https://wa.me/2349033383479"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 text-zinc-400 hover:text-[#25D366] hover:border-[#25D366]/40 hover:bg-[#25D366]/5 transition-all duration-200"
            >
              <WhatsAppIcon />
            </a>
            <a
              href="https://instagram.com/zincstore"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 text-zinc-400 hover:text-pink-400 hover:border-pink-400/40 hover:bg-pink-400/5 transition-all duration-200"
            >
              <InstagramIcon />
            </a>
            <a
              href="#collections"
              className="ml-2 px-4 py-2 bg-white text-zinc-950 text-xs font-bold tracking-widest uppercase rounded-lg hover:bg-zinc-200 transition-colors duration-200"
            >
              Shop Now
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen((prev: boolean) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden ml-auto flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-all duration-200"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed top-[68px] left-0 right-0 z-40 md:hidden bg-zinc-950/98 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ease-in-out ${
          menuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-3">
          <ul className="flex flex-col gap-1">
            {navLinks.map(({ href, label }: NavLink) => {
              const isActive: boolean = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-mono border transition-all duration-200 ${
                      isActive
                        ? "text-white bg-white/10 border-white/20"
                        : "text-zinc-400 border-transparent hover:text-white hover:bg-white/5 hover:border-white/10"
                    }`}
                  >
                    {label}
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex gap-3 pt-2 border-t border-white/10">
            <a
              href="https://wa.me/2348000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 text-zinc-400 hover:text-[#25D366] hover:border-[#25D366]/30 text-xs font-mono transition-all duration-200"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
            <a
              href="https://instagram.com/zincstore"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 text-zinc-400 hover:text-pink-400 hover:border-pink-400/30 text-xs font-mono transition-all duration-200"
            >
              <InstagramIcon /> Instagram
            </a>
          </div>

          <a
            href="#collections"
            className="w-full text-center py-3 bg-white text-zinc-950 text-xs font-bold tracking-widest uppercase rounded-xl hover:bg-zinc-200 transition-colors duration-200"
          >
            Shop Now
          </a>
        </div>
      </div>
    </>
  );
}