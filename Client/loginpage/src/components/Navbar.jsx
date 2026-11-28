import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import DomeLogo from './DomeLogo.jsx';

const links = [
  { label: 'Civic Services', href: '#civic-services' },
  { label: 'Citizen Portal', href: '#citizen-portal', active: true },
  { label: 'Official Portal', href: '#official-portal' },
];

function NavLink({ item, onClick }) {
  return (
    <a
      href={item.href}
      onClick={(e) => { e.preventDefault(); onClick?.(); }}
      className={`group relative py-1 text-sm font-medium transition-colors duration-200 ${item.active ? 'text-brand' : 'text-ink hover:text-brand'}`}
    >
      {item.label}
      <span className={`absolute -bottom-0.5 left-0 h-0.5 bg-brand transition-all duration-300 ${item.active ? 'w-full' : 'w-0 group-hover:w-full'}`} />
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 w-full border-b border-mute/15 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/login" className="flex items-center gap-3">
          <motion.span whileHover={{ scale: 1.08 }} transition={{ type: 'tween', duration: 0.2 }} className="flex h-10 w-10 items-center justify-center rounded-lg bg-blush text-brand">
            <DomeLogo className="h-7 w-7" />
          </motion.span>
          <span className="text-lg font-bold tracking-tight text-ink">Ahilyanagar City</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => <NavLink key={l.label} item={l} />)}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-ink transition-colors hover:bg-blush hover:text-brand md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-mute/15 bg-white md:hidden"
          >
            <div className="flex flex-col gap-4 px-4 py-4">
              {links.map((l) => <NavLink key={l.label} item={l} onClick={() => setOpen(false)} />)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
