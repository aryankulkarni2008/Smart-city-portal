import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar.jsx';
import BrandingPanel from './BrandingPanel.jsx';

/** Shared shell: navbar + branding stay mounted; only the form side transitions between routes. */
export default function AuthLayout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-mute/15 bg-white shadow-xl shadow-ink/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-ink/10 lg:grid-cols-[5fr_6fr]"
        >
          <BrandingPanel />
          <section className="flex items-center p-5 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full"
              >
                {outlet}
              </motion.div>
            </AnimatePresence>
          </section>
        </motion.div>
      </main>
    </div>
  );
}
