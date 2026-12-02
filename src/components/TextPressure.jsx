'use client';

// TextPressure from React Bits (JS-CSS variant): https://reactbits.dev/text-animations/text-pressure
// Component ported from https://codepen.io/JuanFuentes/full/rgXKGQ
// Unchanged except where marked "Infinitica:". The additions let it sit inline inside an existing
// heading: `as` (element), `autoSize` (fit-to-width vs inherit size), `uppercase`, and an empty
// `fontUrl` to skip the runtime @import when the font is already loaded (e.g. via next/font).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const RIPPLE_LIFE = 1.3;
const MAX_RIPPLES = 6;
const WAVE_PERIOD = 3.2;
const PULSE_PERIOD = 2.8;
const PULSE_DEPTH = 0.42;

const dist = (a, b) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
};

const clamp01 = value => Math.min(1, Math.max(0, value));

const getIdlePressure = (mode, position, clock, spread) => {
  if (mode === 'wave') {
    const crest = 0.5 + 0.5 * Math.cos(Math.PI * 2 * (position / spread - clock / WAVE_PERIOD));
    return crest * crest;
  }
  if (mode === 'pulse') {
    const lag = Math.abs(position - 0.5) * 0.4;
    const breath = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (clock / PULSE_PERIOD - lag));
    return PULSE_DEPTH * breath * breath * (3 - 2 * breath);
  }
  return 0;
};

const getRipplePressure = (ripples, point, now, span) => {
  const band = Math.max(span * 0.14, 32);
  let total = 0;
  for (const ripple of ripples) {
    const age = (now - ripple.start) / 1000;
    if (age <= 0 || age >= RIPPLE_LIFE) continue;
    const offset = (dist(ripple, point) - age * span * 1.25) / band;
    if (offset <= -1 || offset >= 1) continue;
    const fade = 1 - age / RIPPLE_LIFE;
    const swell = (1 - offset * offset) ** 2 * fade * fade * Math.min(1, age / 0.06);
    total = 1 - (1 - total) * (1 - swell);
  }
  return total;
};

const TextPressure = ({
  text = 'Compressa',
  fontFamily = 'Roboto Flex',
  fontUrl = 'https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap',

  width = true,
  weight = true,
  italic = true,
  alpha = false,

  flex = true,
  stroke = false,
  scale = false,

  radius = 0.5,
  smoothing = 0.5,

  idle = 'none',
  idleSpeed = 1,
  clickRipple = true,

  textColor = 'currentColor',
  pressureColor = '',
  strokeColor = '#FF0000',
  strokeWidth = 3,
  className = '',

  minFontSize = 24,

  // Infinitica: options for using it inline inside another heading.
  as: Tag = 'h1',
  autoSize = true,
  uppercase = true,

  // Infinitica: idle="rest" holds every letter at this style until the cursor comes near,
  // then letters near it swell above it and everything eases back when the cursor leaves.
  restWeight = 600,
  restWidth = 100,

  // Infinitica: split="words" reacts per word. Spaces stay plain text so paragraphs wrap normally,
  // and words thicken with a text stroke (up to wordStroke em) instead of a weight change: a stroke
  // does not change a word's width, so lines never reflow and spacing stays natural.
  split = 'chars',
  wordStroke = 0.045
}) => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const spansRef = useRef([]);
  const wakeRef = useRef(null);
  const visibleRef = useRef(true);
  const ripplesRef = useRef([]);
  const optionsRef = useRef({
    width,
    weight,
    italic,
    alpha,
    radius,
    smoothing,
    idle,
    idleSpeed,
    clickRipple,
    textColor,
    pressureColor,
    restWeight,
    restWidth,
    split,
    wordStroke
  });

  const mouseRef = useRef({ x: 0, y: 0 });
  const cursorRef = useRef({ x: 0, y: 0, seen: false });

  const [fontSize, setFontSize] = useState(minFontSize);
  const [scaleY, setScaleY] = useState(1);

  const chars = Array.from(text);

  useEffect(() => {
    optionsRef.current = {
      width,
      weight,
      italic,
      alpha,
      radius,
      smoothing,
      idle,
      idleSpeed,
      clickRipple,
      textColor,
      pressureColor,
      restWeight,
      restWidth,
      split,
      wordStroke
    };
    wakeRef.current?.();
  }, [width, weight, italic, alpha, radius, smoothing, idle, idleSpeed, clickRipple, textColor, pressureColor, restWeight, restWidth, split, wordStroke]);

  useEffect(() => {
    const container = containerRef.current;
    const cursor = cursorRef.current;
    const wake = () => wakeRef.current?.();
    const track = (x, y) => {
      cursor.x = x;
      cursor.y = y;
      cursor.seen = true;
      wake();
    };
    const handleMouseMove = e => track(e.clientX, e.clientY);
    const handleTouch = e => {
      const t = e.touches[0];
      if (t) track(t.clientX, t.clientY);
    };
    const handleLeave = () => {
      cursor.seen = false;
      wake();
    };
    const handlePress = e => {
      if (!optionsRef.current.clickRipple) return;
      const ripples = ripplesRef.current;
      ripples.push({ x: e.clientX, y: e.clientY, start: performance.now() });
      if (ripples.length > MAX_RIPPLES) ripples.shift();
      wake();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('touchend', handleLeave);
    window.addEventListener('touchcancel', handleLeave);
    window.addEventListener('scroll', wake, { passive: true, capture: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);
    document.fonts?.addEventListener?.('loadingdone', wake);
    container?.addEventListener('pointerdown', handlePress);

    if (container) {
      const { left, top, width, height } = container.getBoundingClientRect();
      mouseRef.current.x = left + width / 2;
      mouseRef.current.y = top + height / 2;
      cursor.x = mouseRef.current.x;
      cursor.y = mouseRef.current.y;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      if (entry.isIntersecting) wake();
    });
    if (container) observer.observe(container);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('touchend', handleLeave);
      window.removeEventListener('touchcancel', handleLeave);
      window.removeEventListener('scroll', wake, { capture: true });
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      document.fonts?.removeEventListener?.('loadingdone', wake);
      container?.removeEventListener('pointerdown', handlePress);
      observer.disconnect();
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || !autoSize) return; // Infinitica: inline mode inherits the surrounding font size

    const resize = () => {
      const { width: containerW, height: containerH } = container.getBoundingClientRect();
      const nextFontSize = Math.max(chars.length ? containerW / (chars.length / 2) : minFontSize, minFontSize);
      setFontSize(nextFontSize);
      setScaleY(scale && containerH > 0 ? containerH / nextFontSize : 1);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [chars.length, minFontSize, scale, autoSize]);

  useEffect(() => {
    const title = titleRef.current;
    const container = containerRef.current;
    if (!title || !container) return;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const applied = [];
    let rafId = 0;
    let last = 0;
    let idleFrames = 0;
    let clock = 0;
    let engage = ['wave', 'pulse', 'rest'].includes(optionsRef.current.idle) ? 0 : 1;

    const tick = now => {
      rafId = 0;
      const elapsed = last ? Math.min(now - last, 64) : 1000 / 60;
      last = now;

      const options = optionsRef.current;
      const idleMode =
        (options.idle === 'wave' || options.idle === 'pulse') && !motionQuery?.matches ? options.idle : 'none';
      const mouse = mouseRef.current;
      const cursor = cursorRef.current;
      const lag = 1000 * options.smoothing * options.smoothing;
      const follow = lag > 1 ? 1 - Math.exp(-elapsed / lag) : 1;
      mouse.x += (cursor.x - mouse.x) * follow;
      mouse.y += (cursor.y - mouse.y) * follow;

      const restMode = options.idle === 'rest'; // Infinitica
      let present = 1;
      if (idleMode !== 'none' || restMode) {
        const box = container.getBoundingClientRect();
        // Infinitica: in rest mode, "near" includes a margin of half the line height around it.
        const pad = restMode ? Math.min(box.height * 0.5, 48) : 0;
        const inside =
          cursor.x >= box.left - pad && cursor.x <= box.right + pad && cursor.y >= box.top - pad && cursor.y <= box.bottom + pad;
        present = cursor.seen && inside ? 1 : 0;
      }
      engage += (present - engage) * (1 - Math.exp(-elapsed / 320));
      if (Math.abs(present - engage) < 0.002) engage = present;
      const idling = idleMode !== 'none' && engage < 1;
      if (idling) clock += (elapsed / 1000) * options.idleSpeed;

      const ripples = ripplesRef.current;
      while (ripples.length && now - ripples[0].start > RIPPLE_LIFE * 1000) ripples.shift();

      const titleRect = title.getBoundingClientRect();
      // Infinitica: in word mode the reach is measured in ems (radius x 18em), so it covers about
      // 3-4 words at any screen size instead of a fraction of the paragraph's width.
      const maxDist =
        options.split === 'words'
          ? Math.max(parseFloat(getComputedStyle(title).fontSize) * options.radius * 18, 1)
          : Math.max(titleRect.width * options.radius, 1);
      const spread = Math.max(options.radius * 2, 0.2);
      const spans = spansRef.current;
      const centers = spans.map(span => {
        if (!span) return null;
        const rect = span.getBoundingClientRect();
        return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
      });

      let changed = false;
      spans.forEach((span, i) => {
        const center = centers[i];
        if (!span || !center) return;

        // Infinitica: in word mode, vertical distance counts 6x so the swell stays on the cursor's
        // own line (about 3-4 words) instead of spilling onto the lines above and below.
        const d = options.split === 'words' ? Math.hypot(center.x - mouse.x, (center.y - mouse.y) * 6) : dist(mouse, center);
        let pressure = clamp01(1 - d / maxDist);
        if (idling) {
          const position = (center.x - titleRect.left) / Math.max(titleRect.width, 1);
          const resting = getIdlePressure(idleMode, position, clock, spread);
          pressure = resting + (pressure - resting) * engage;
        }
        if (ripples.length) {
          const swell = getRipplePressure(ripples, center, now, titleRect.width);
          pressure = 1 - (1 - pressure) * (1 - swell);
        }

        // Infinitica: word mode thickens words with a text stroke (no width change, so no reflow).
        if (options.split === 'words') {
          const lift = restMode ? pressure * engage : pressure;
          const em = lift * options.wordStroke;
          const stroke = em > 0.0005 ? `${em.toFixed(4)}em currentColor` : '';
          if (!applied[i] || applied[i].span !== span || applied[i].settings !== stroke) {
            span.style.webkitTextStroke = stroke;
            applied[i] = { span, settings: stroke };
            changed = true;
          }
          return;
        }

        let wdth = options.width ? Math.floor(5 + 200 * pressure) : 100;
        let wght = options.weight ? Math.floor(100 + 900 * pressure) : 400;
        let italVal = options.italic ? pressure.toFixed(2) : '0';
        if (restMode) {
          // Infinitica: swell up from the rest style only (never thinner), scaled by how engaged the cursor is.
          const lift = pressure * engage;
          wght = options.weight ? Math.round(options.restWeight + (1000 - options.restWeight) * lift) : options.restWeight;
          wdth = options.width ? Math.round(options.restWidth + (151 - options.restWidth) * lift) : options.restWidth;
          italVal = options.italic ? lift.toFixed(2) : '0';
        }
        const alphaVal = options.alpha ? pressure.toFixed(2) : '';
        const tint = Math.round((1 - (1 - pressure) * (1 - pressure)) * 100);
        const color = options.pressureColor
          ? `color-mix(in oklab, ${options.pressureColor} ${tint}%, ${options.textColor})`
          : '';
        const settings = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${italVal}`;
        const previous = applied[i];

        if (
          !previous ||
          previous.span !== span ||
          previous.settings !== settings ||
          previous.alphaVal !== alphaVal ||
          previous.color !== color
        ) {
          span.style.fontVariationSettings = settings;
          span.style.opacity = alphaVal;
          span.style.color = color;
          applied[i] = { span, settings, alphaVal, color };
          changed = true;
        }
      });

      const moving = Math.abs(cursor.x - mouse.x) > 0.1 || Math.abs(cursor.y - mouse.y) > 0.1;
      const animating = moving || idling || engage !== present || ripples.length > 0;
      idleFrames = animating ? 0 : idleFrames + 1;

      if (animating || (changed && idleFrames < 60)) rafId = requestAnimationFrame(tick);
      else last = 0;
    };

    const wake = () => {
      if (!rafId && visibleRef.current) rafId = requestAnimationFrame(tick);
    };

    wakeRef.current = wake;
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      wakeRef.current = null;
    };
  }, []);

  useEffect(() => {
    wakeRef.current?.();
  }, [fontSize, scaleY, text, flex, fontFamily]);

  const titleStyle = {
    fontFamily,
    textTransform: uppercase ? 'uppercase' : undefined, // Infinitica: optional
    fontSize: autoSize ? fontSize : 'inherit', // Infinitica: inline mode inherits size
    lineHeight: autoSize ? 1 : 'inherit',
    transform: autoSize ? `scale(1, ${scaleY})` : undefined,
    transformOrigin: 'center top',
    margin: 0,
    textAlign: 'center',
    userSelect: split === 'words' ? 'text' : 'none', // Infinitica: paragraphs stay selectable
    whiteSpace: split === 'words' ? 'normal' : 'nowrap', // Infinitica: paragraphs wrap
    // Infinitica: in rest mode the very first paint (before any JS runs) already shows the rest style.
    fontWeight: idle === 'rest' ? restWeight : 100,
    fontVariationSettings: idle === 'rest' ? `'wght' ${restWeight}, 'wdth' ${restWidth}` : undefined,
    width: autoSize ? '100%' : undefined,
    color: textColor,
    display: flex ? 'flex' : autoSize ? undefined : 'inline',
    justifyContent: flex ? 'space-between' : undefined,
    '--text-pressure-stroke-width': `${strokeWidth}px`,
    '--text-pressure-stroke-color': strokeColor
  };

  // Infinitica: a <span> container, so the component is valid inside a heading.
  return (
    <span
      ref={containerRef}
      style={
        autoSize
          ? { display: 'block', position: 'relative', width: '100%', height: '100%', background: 'transparent' }
          : { display: split === 'words' ? 'inline' : 'inline-block', position: 'relative', background: 'transparent' }
      }
    >
      {/* Infinitica: only emit the <style> block when it does something (font import or stroke mode),
          so no CSS text ends up inside a heading's text content. */}
      {(fontUrl || stroke) && <style>{`
        ${fontUrl ? `@import url('${fontUrl}');` : ''}

        .text-pressure-title.is-stroke span {
          position: relative;
        }

        .text-pressure-title.is-stroke span::after {
          content: attr(data-char);
          position: absolute;
          left: 0;
          top: 0;
          color: transparent;
          z-index: -1;
          -webkit-text-stroke-width: var(--text-pressure-stroke-width);
          -webkit-text-stroke-color: var(--text-pressure-stroke-color);
        }
      `}</style>}
      <Tag
        ref={titleRef}
        aria-label={Tag === 'h1' ? text : undefined}
        className={`text-pressure-title ${stroke ? 'is-stroke' : ''} ${className}`}
        style={titleStyle}
      >
        {split === 'words'
          ? // Infinitica: word mode. Spaces stay plain text (natural wrapping); each word is one unit.
            (() => {
              let n = 0;
              return text.split(/(\s+)/).map((token, t) => {
                if (!token) return null;
                if (/^\s+$/.test(token)) return ' ';
                const i = n++;
                return (
                  <span
                    key={t}
                    ref={el => {
                      spansRef.current[i] = el;
                    }}
                    className="tp-word"
                  >
                    {token}
                  </span>
                );
              });
            })()
          : chars.map((char, i) => (
          <span
            key={i}
            ref={el => {
              spansRef.current[i] = el;
            }}
            data-char={char}
            // Infinitica: inline use keeps the letters as real text (the parent heading carries the label).
            aria-hidden={Tag === 'h1' ? 'true' : undefined}
            style={{ display: 'inline-block' }}
          >
            {/* Infinitica: a lone space collapses to zero width in an inline-block; use a non-breaking space. */}
            {char === ' ' ? ' ' : char}
          </span>
        ))}
      </Tag>
    </span>
  );
};

export default TextPressure;
