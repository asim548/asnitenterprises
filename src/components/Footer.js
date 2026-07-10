import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

const quickLinks = [
  { href: '/home', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Our Team' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
];

const serviceLinks = [
  { href: '/services/power-distribution', label: 'Power Distribution' },
  { href: '/services/smart-grid-ami', label: 'Smart Grid & AMI' },
  { href: '/services/information-technology', label: 'IT Solutions' },
  { href: '/services/renewable-energy', label: 'Renewable Energy' },
  { href: '/services/telecommunications', label: 'Telecommunications' },
];

const WHATSAPP_URL = 'https://wa.me/923430038428?text=Hello%20ASNIT%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/images/logo.png"
                alt="ASNIT Enterprises"
                width={48}
                height={48}
                className="rounded-md"
              />
              <div>
                <span className="text-xl font-bold text-white">ASNIT</span>
                <span className="block text-brand-red text-xs font-bold tracking-widest uppercase">Enterprises</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-2">
              Power Solution and Total Quality Management
            </p>
            <p className="text-xs text-gray-400">
              Engineering Excellence · Reliable Delivery · Sustainable Solutions
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-gold-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-gold-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span>Gurmani Plaza, 192A Model Town Market, Avenue Road, Multan, Pakistan</span>
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="tel:+923430038428" className="hover:text-gold-400 transition-colors">
                  0343 0038428
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="mailto:asnitenterprises@gmail.com" className="hover:text-gold-400 transition-colors">
                  asnitenterprises@gmail.com
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#25D366] hover:text-[#20bd5a] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} ASNIT Enterprises &amp; Consultants. All rights reserved.</p>
          <p>Engineering Consultancy &amp; EPC Contractor — Multan, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
