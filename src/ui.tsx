import { useEffect, type ReactNode } from 'react';
import { Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile } from './data';

export function assetUrl(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}

export function External({ href, children, label, className }: { href: string; children: ReactNode; label?: string; className?: string }) {
  const external = /^https?:/.test(href);
  return <a href={href} aria-label={label} className={className} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{children}</a>;
}

export function Github({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.23 3.27.94.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.76 10.76 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/>
  </svg>;
}

export function Linkedin({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55C22 2.69 21.31 2 20.45 2ZM8 18.5H5V9h3v9.5ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18.5h-3v-4.65c0-1.11-.02-2.55-1.55-2.55-1.55 0-1.79 1.21-1.79 2.47v4.73h-3V9h2.88v1.3h.04c.4-.76 1.38-1.55 2.84-1.55 3.04 0 3.6 2 3.6 4.6v5.15Z"/>
  </svg>;
}

export function Socials() {
  return <div className="socials">
    <External href={profile.github} label="GitHub"><Github size={17}/></External>
    <External href={profile.linkedin} label="LinkedIn"><Linkedin size={17}/></External>
    <External href={'mailto:' + profile.email} label="Email"><Mail size={17}/></External>
  </div>;
}

export function Section({ id, label, title, children, className = '' }: { id: string; label: string; title: string; children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <section id={id} className={'section ' + className} aria-labelledby={id + '-title'}>
    <motion.div className="container" initial={reduced ? false : { y: 15 }} whileInView={{ y: 0 }} transition={{ duration: .5 }} viewport={{ once: true, amount: .04 }}>
      <div className="section-head"><p className="eyebrow">{label}</p><h2 id={id + '-title'}>{title}</h2></div>
      {children}
    </motion.div>
  </section>;
}

export function Tags({ value }: { value: string }) {
  return <ul className="tags">{value.split(', ').map(tag => <li key={tag}>{tag}</li>)}</ul>;
}

export function PageMeta({ title, description, path }: { title: string; description: string; path: string }) {
  useEffect(() => {
    document.title = title;
    for (const [selector, value] of [['name="description"', description], ['property="og:title"', title], ['property="og:description"', description]]) {
      document.querySelector(`meta[${selector}]`)?.setAttribute('content', value);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical instanceof HTMLLinkElement) {
      const url = new URL(canonical.href);
      url.hash = path === '/' ? '' : path;
      canonical.href = url.href;
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', url.href);
    }
  }, [title, description, path]);
  return null;
}
