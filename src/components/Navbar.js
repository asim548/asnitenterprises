'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { Menu, X, LogIn, LogOut } from 'lucide-react';

const navLinks = [
  { href: '/home', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Team' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { status } = useSession();
  const isAuthenticated = status === 'authenticated';
  const isLoading = status === 'loading';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleSignOut = () => {
    signOut({ callbackUrl: '/login' });
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href) => {
    if (href === '/home') return pathname === '/home';
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-navy-900/5 border-b border-gray-100'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[4.5rem]">
          <Link href="/home" className="flex items-center gap-3 group shrink-0">
            <Image
              src="/images/logo.png"
              alt="ASNIT Enterprises"
              width={44}
              height={44}
              className="rounded-md group-hover:scale-105 transition-transform duration-300"
              priority
            />
            <div className="hidden sm:block leading-tight">
              <span className="text-lg font-bold text-navy-700 tracking-tight group-hover:text-navy-900 transition-colors">
                ASNIT
              </span>
              <span className="block text-[10px] font-bold text-brand-red tracking-[0.2em] uppercase">
                Enterprises
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                  isActive(link.href)
                    ? 'text-navy-700'
                    : 'text-gray-600 hover:text-navy-700 hover:bg-navy-50'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gold-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-brand-red px-3 py-2 rounded-md transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            ) : !isLoading ? (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-gold-600 px-3 py-2 rounded-md transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </Link>
            ) : null}
            <Link
              href="/contact"
              className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-5 py-2.5 rounded-lg text-sm transition-all hover:shadow-md hover:shadow-gold-500/20"
            >
              Get a Quote
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 text-navy-700 rounded-md hover:bg-navy-50 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            mobileOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-gray-100 pb-4 pt-2">
            <div className="flex flex-col gap-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'text-navy-700 bg-navy-50 border-l-4 border-gold-500'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-3 px-3">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center justify-center gap-2 border border-navy-200 text-navy-700 font-medium px-5 py-2.5 rounded-lg text-sm transition-colors hover:bg-navy-50 hover:text-brand-red"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                ) : !isLoading ? (
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center gap-2 border border-navy-200 text-navy-700 font-medium px-5 py-2.5 rounded-lg text-sm transition-colors hover:bg-navy-50"
                  >
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </Link>
                ) : null}
                <Link
                  href="/contact"
                  className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-5 py-2.5 rounded-lg text-sm text-center transition-colors"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
