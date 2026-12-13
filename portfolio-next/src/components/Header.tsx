'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export function Header() {
  const pathname = usePathname();

  const nav = [
    { href: '/', label: 'PIPELINE' },
    { href: '/#community', label: 'CONTROL PLANE' },
    { href: '/#contact', label: 'DIRECT LINK' },
  ];

  return (
    <header className="corner-frame" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 'var(--z-header)', background: 'rgba(10,10,10,0.9)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--c-line)' }}>
      <Link href="/" className="corner-frame__label" aria-label="Home">MILAN GABRIEL — DATA SYSTEMS</Link>
      <nav className="flex items-center gap-8" style={{ fontFamily: 'var(--f-mono)', fontSize: 'var(--t-xs)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-[var(--c-muted)] hover:text-[var(--c-accent)] transition-colors"
            aria-current={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href)) ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}