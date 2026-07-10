'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-navy-900">
        <div className="absolute inset-0 auth-grid-bg opacity-40" />
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link href="/login" className="flex items-center gap-3 group">
            <Image
              src="/images/logo.png"
              alt="ASNIT Enterprises"
              width={56}
              height={56}
              className="rounded-lg shadow-lg group-hover:scale-105 transition-transform"
            />
            <div>
              <span className="text-white font-bold text-lg tracking-wide">ASNIT</span>
              <span className="block text-brand-red text-xs font-semibold tracking-widest uppercase">Enterprises</span>
            </div>
          </Link>

          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center gap-2 text-gold-400">
              <Zap className="w-5 h-5" />
              <span className="text-sm font-medium tracking-wide uppercase">Powering Solutions. Building Tomorrow.</span>
            </div>
            <h2 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
              Engineering Excellence for Pakistan&apos;s Power Sector
            </h2>
            <p className="text-gray-300 text-lg max-w-md leading-relaxed">
              Trusted partner for DISCOs, NEPRA, WAPDA, and international development agencies across power infrastructure and smart grid programs.
            </p>
            <div className="flex gap-8 pt-4">
              {[
                { value: '34+', label: 'Years Experience' },
                { value: '50+', label: 'Major Projects' },
                { value: '9', label: 'DISCO Partners' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-gold-400">{stat.value}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} ASNIT Enterprises &amp; Consultants
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-navy-50 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold-500/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative w-full max-w-md animate-fade-in-up">
          <div className="lg:hidden flex justify-center mb-8">
            <Link href="/login" className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="ASNIT" width={48} height={48} className="rounded-lg" />
              <div>
                <span className="text-navy-700 font-bold text-lg">ASNIT</span>
                <span className="block text-brand-red text-xs font-semibold tracking-widest uppercase">Enterprises</span>
              </div>
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-navy-700 mb-2">{title}</h1>
              <p className="text-gray-500 text-sm">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
