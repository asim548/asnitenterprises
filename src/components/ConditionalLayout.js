'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

const AUTH_ROUTES = ['/login', '/signup'];

export default function ConditionalLayout({ children }) {
  const pathname = usePathname();
  const isAuth = AUTH_ROUTES.some((route) => pathname === route);

  if (isAuth) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
