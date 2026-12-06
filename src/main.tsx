import { lazy, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react';
import { Home } from './Home';
import { Socials } from './ui';
import { profile } from './data';
import { ViewCount } from './ViewCount';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';

const CaseStudy = lazy(() => import('./CaseStudy'));
const nav = [['Home', 'home'], ['About', 'about'], ['Experience', 'experience'], ['Skills', 'skills'], ['Projects', 'projects'], ['Contact', 'contact']];

function Layout() {
  const location = useLocation();
  const { pathname, hash, key } = location;
  const reduced = useReducedMotion();
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, mass: .28 });
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 30);
      if (pathname !== '/') return;
      const section = [...nav].sort((a, b) => (document.getElementById(b[1])?.offsetTop ?? 0) - (document.getElementById(a[1])?.offsetTop ?? 0))
        .find(([, id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 145);
      setActive(section?.[1] ?? 'home');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (key !== 'default') document.getElementById('main')?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, reduced]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  const links = nav.map(([label, id]) => <Link key={id} to={'/#' + id} onClick={() => setOpen(false)}
    aria-current={pathname === '/' && active === id ? 'location' : undefined}>{label}</Link>);
  return <>
    <button className="skip" type="button" onClick={() => document.getElementById('main')?.focus()}>Skip to content</button>
    <header className={'header' + (scrolled || open || pathname !== '/' ? ' header-solid' : '')}>
      <div className="container header-inner">
        <Link className="brand" aria-label="M Vishal, home" to="/#home" onClick={() => setOpen(false)}>MV<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Primary">{links}</nav>
        <Link className="button nav-resume" to="/#resume">Resume <ArrowUpRight size={14}/></Link>
        <button className="menu-toggle" id="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
      <AnimatePresence>{open && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
        {links}<Link to="/#resume" onClick={() => setOpen(false)}>Resume <ArrowUpRight size={14}/></Link>
      </motion.nav>}</AnimatePresence>
      <motion.div aria-hidden className="progress" style={{ scaleX: reduced ? scrollYProgress : progress }}/>
    </header>
    <main id="main" tabIndex={-1}>
      <Suspense fallback={<p className="container route-loading" role="status">Loading case study…</p>}>
        <motion.div key={pathname} initial={reduced || key === 'default' ? false : { opacity: .55, y: 8 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: .3, ease: [.22, 1, .36, 1] }}>
          <Routes><Route path="/" element={<Home/>}/><Route path="/projects/:slug" element={<CaseStudy/>}/><Route path="*" element={<CaseStudy/>}/></Routes>
        </motion.div>
      </Suspense>
    </main>
    <footer className="footer">
      <div className="container footer-grid">
        <div><Link className="brand" to="/#home">MV<span>.</span></Link><p>{profile.name} · {profile.title}</p></div>
        <Socials/>
        <button className="back-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })}><ArrowUp size={16}/> Back to top</button>
        <small className="footer-meta"><span>© {new Date().getFullYear()} {profile.name}</span><ViewCount/></small>
        <small>Designed with precision. Built with purpose.</small>
      </div>
    </footer>
  </>;
}

const documentNavigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
const { hash: routeHash, pathname: pagePath, search } = window.location;
const isHomeRoute = !routeHash || routeHash === '#/' || routeHash.startsWith('#/#');

if (documentNavigation?.type === 'reload' && isHomeRoute) {
  // Discard the home section target before HashRouter reads it.
  window.history.scrollRestoration = 'manual';
  window.history.replaceState(window.history.state, '', pagePath + search);
}

createRoot(document.getElementById('root')!).render(<HashRouter><MotionConfig reducedMotion="user"><Layout/></MotionConfig></HashRouter>);
