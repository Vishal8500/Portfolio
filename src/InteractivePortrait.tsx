import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { motion, useMotionTemplate, useSpring, useTransform } from 'framer-motion';
import { assetUrl } from './ui';

const portraitSizes = '(max-width: 700px) 88vw, 450px';
const portraitSources = assetUrl('/images/profile-480.webp') + ' 480w, ' + assetUrl('/images/profile-960.webp') + ' 960w';
const photo = assetUrl('/images/profile.jpg');
const spring = { stiffness: 170, damping: 24, mass: .55 };

export function InteractivePortrait() {
  const [active, setActive] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);
  const coordinates = useRef<HTMLSpanElement>(null);
  const input = useRef<MediaQueryList>(null);
  const x = useSpring(50, spring);
  const y = useSpring(50, spring);
  const scale = useSpring(1, spring);
  const rotateY = useTransform(x, [0, 100], [-7, 7]);
  const rotateX = useTransform(y, [0, 100], [7, -7]);
  const outlineX = useTransform(x, [0, 100], [-5, 5]);
  const outlineY = useTransform(y, [0, 100], [-5, 5]);
  const left = useMotionTemplate`${x}%`;
  const top = useMotionTemplate`${y}%`;
  const colorMask = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, #000 var(--scan-inner), transparent var(--scan-outer))`;
  const meshMask = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, #000 12px, #000 var(--scan-mesh-core), transparent var(--scan-inner))`;
  const glow = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, #8b101c82, transparent 68%)`;
  const reflection = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, #f2d675a6, transparent 48%)`;

  useEffect(() => {
    const query = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    input.current = query;
    const reset = () => {
      if (query.matches) return;
      setActive(false);
      x.jump(50);
      y.jump(50);
      scale.jump(1);
    };
    query.addEventListener('change', reset);
    return () => query.removeEventListener('change', reset);
  }, [x, y, scale]);

  function track(event: PointerEvent<HTMLDivElement>) {
    if (!input.current?.matches || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const relativeX = Math.min(100, Math.max(0, (event.clientX - box.left) / box.width * 100));
    const relativeY = Math.min(100, Math.max(0, (event.clientY - box.top) / box.height * 100));
    x.set(relativeX);
    y.set(relativeY);
    if (coordinates.current) coordinates.current.textContent = `X ${relativeX.toFixed(0).padStart(3, '0')} / Y ${relativeY.toFixed(0).padStart(3, '0')}`;
  }

  function enter(event: PointerEvent<HTMLDivElement>) {
    if (!input.current?.matches || event.pointerType !== 'mouse') return;
    track(event);
    setHasScanned(true);
    setActive(true);
    scale.set(1.035);
  }

  function leave() {
    setActive(false);
    x.set(50);
    y.set(50);
    scale.set(1);
  }

  return <div className="portrait-area" data-scanning={active}>
    <motion.div className="portrait-ambient" style={{ backgroundImage: glow }} aria-hidden/>
    <div className="portrait-grid" aria-hidden/>
    <motion.div className="portrait-outline" style={{ x: outlineX, y: outlineY }} aria-hidden/>
    <div className="portrait-hitbox" onPointerEnter={enter} onPointerMove={track} onPointerLeave={leave} onPointerCancel={leave}>
      <motion.div className="portrait-frame" style={{ rotateX, rotateY, scale }}>
        <picture className="portrait-base">
          <source type="image/webp" srcSet={portraitSources} sizes={portraitSizes}/>
          <img src={photo} alt="M Vishal in a black suit, photographed in profile" fetchPriority="high" width="960" height="1350"/>
        </picture>
        {hasScanned && <div className="portrait-scan" aria-hidden>
          <motion.div className="portrait-color" style={{ maskImage: colorMask }}>
            <picture>
              <source type="image/webp" srcSet={portraitSources} sizes={portraitSizes}/>
              <img src={photo} alt="" width="960" height="1350"/>
            </picture>
          </motion.div>
          <motion.div className="portrait-mesh" style={{ maskImage: meshMask }}>
            <img src={assetUrl('/images/profile-wireframe.svg')} alt="" width="480" height="675"/>
          </motion.div>
          <motion.div className="portrait-reflection" style={{ backgroundImage: reflection }}/>
          <motion.svg className="portrait-guide" style={{ left, top }} viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="83" stroke="currentColor" strokeOpacity=".52" strokeDasharray="13 10 2 10"/>
            <path d="M14 32V14H32M168 14h18v18m0 136v18h-18m-136 0H14v-18" stroke="currentColor" strokeOpacity=".82"/>
            <circle cx="100" cy="17" r="2" fill="#b91c2c"/>
            <circle cx="183" cy="100" r="2" fill="#d4af37"/>
          </motion.svg>
        </div>}
        <span className="portrait-coordinates" ref={coordinates} aria-hidden/>
        <span className="corner corner-tl"/><span className="corner corner-tr"/><span className="corner corner-bl"/><span className="corner corner-br"/>
        <span className="portrait-caption"><span/> M VISHAL <span className="caption-line"/> INDIA</span>
      </motion.div>
    </div>
    <span className="portrait-index" aria-hidden>FIG. 01 <span/> {active ? 'NEURAL WIREFRAME' : 'PERSONAL PORTRAIT'}</span>
    <span className="cross cross-top" aria-hidden>+</span><span className="cross cross-bottom" aria-hidden>+</span>
  </div>;
}
