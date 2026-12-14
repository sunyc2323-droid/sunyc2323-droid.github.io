import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import GameModal from './GameModal';

const IMAGES = [
  {
    src: '/assets/toonhub-hero-cutout.webp',
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    src: '/assets/toonhub-hero-cutout.webp',
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
  {
    src: '/assets/toonhub-hero-cutout.webp',
    bg: '#E882B4',
    panel: '#ED9DC4',
  },
  {
    src: '/assets/toonhub-hero-cutout.webp',
    bg: '#6EB5FF',
    panel: '#8DC4FF',
  },
] as const;

const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const TRANSITION_DURATION = 650;
const MOBILE_BREAKPOINT = 640;

const NOISE_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E\")";

type Role = 'center' | 'left' | 'right' | 'back';

const getItemStyle = (role: Role, isMobile: boolean): CSSProperties => {
  let left: string;
  let height: string;
  let bottom: string;
  let blur: number;
  let opacity: number;
  let zIndex: number;
  let scale: number;

  switch (role) {
    case 'center':
      left = '50%';
      height = isMobile ? '60%' : '92%';
      bottom = isMobile ? '22%' : '0';
      blur = 0;
      opacity = 1;
      zIndex = 20;
      scale = 1;
      break;
    case 'left':
      left = isMobile ? '20%' : '30%';
      height = isMobile ? '16%' : '28%';
      bottom = isMobile ? '32%' : '12%';
      blur = 2;
      opacity = 0.85;
      zIndex = 10;
      scale = 1;
      break;
    case 'right':
      left = isMobile ? '80%' : '70%';
      height = isMobile ? '16%' : '28%';
      bottom = isMobile ? '32%' : '12%';
      blur = 2;
      opacity = 0.85;
      zIndex = 10;
      scale = 1;
      break;
    case 'back':
      left = '50%';
      height = isMobile ? '13%' : '22%';
      bottom = isMobile ? '32%' : '12%';
      blur = 4;
      opacity = 1;
      zIndex = 5;
      scale = 1;
      break;
  }

  return {
    position: 'absolute',
    left,
    bottom,
    height,
    aspectRatio: '1800 / 872',
    transform: `translateX(-50%) scale(${scale})`,
    filter: `blur(${blur}px)`,
    opacity,
    zIndex,
    transition: `transform ${TRANSITION_DURATION}ms ${EASE}, filter ${TRANSITION_DURATION}ms ${EASE}, opacity ${TRANSITION_DURATION}ms ${EASE}, left ${TRANSITION_DURATION}ms ${EASE}`,
    willChange: 'transform, filter, opacity',
    pointerEvents: 'none',
  };
};

export default function ToonhubHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < MOBILE_BREAKPOINT);
  const [isGameOpen, setIsGameOpen] = useState(false);
  const animationTimer = useRef<number | null>(null);

  useEffect(() => {
    IMAGES.forEach(({ src }) => {
      const image = new Image();
      image.src = src;
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (animationTimer.current !== null) {
        window.clearTimeout(animationTimer.current);
      }
    };
  }, []);

  const navigate = useCallback(
    (direction: 'next' | 'prev') => {
      if (isAnimating) return;

      setIsAnimating(true);
      setActiveIndex((previousIndex) =>
        direction === 'next'
          ? (previousIndex + 1) % IMAGES.length
          : (previousIndex + IMAGES.length - 1) % IMAGES.length,
      );

      animationTimer.current = window.setTimeout(() => {
        setIsAnimating(false);
        animationTimer.current = null;
      }, TRANSITION_DURATION);
    },
    [isAnimating],
  );

  const center = activeIndex;
  const left = (activeIndex + 3) % IMAGES.length;
  const right = (activeIndex + 1) % IMAGES.length;
  const back = (activeIndex + 2) % IMAGES.length;

  const getRole = (index: number): Role => {
    if (index === center) return 'center';
    if (index === left) return 'left';
    if (index === right) return 'right';
    if (index === back) return 'back';
    return 'back';
  };

  return (
    <>
      <div
        className="relative w-full overflow-hidden font-sans"
        style={{
          backgroundColor: IMAGES[activeIndex].bg,
          transition: `background-color ${TRANSITION_DURATION}ms ${EASE}`,
          fontFamily: "'Inter', sans-serif",
        }}
      >
      <div className="relative w-full" style={{ height: '100vh', overflow: 'hidden' }}>
        {/* Film-grain texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            zIndex: 50,
            backgroundImage: NOISE_TEXTURE,
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
            opacity: 0.4,
          }}
        />

        {/* Oversized background wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 flex select-none items-center justify-center"
          style={{ top: '18%', zIndex: 2 }}
        >
          <span
            className="block uppercase"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 'clamp(90px, 28vw, 380px)',
              fontWeight: 900,
              color: '#FFFFFF',
              opacity: 1,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            3D Shape
          </span>
        </div>

        {/* Brand */}
        <div
          className="absolute left-4 top-6 sm:left-8"
          style={{ zIndex: 60 }}
        >
          <span
            className="text-xs font-semibold uppercase text-white"
            style={{ opacity: 0.9, letterSpacing: '0.18em' }}
          >
            Toonhub
          </span>
        </div>

        {/* Figurine carousel */}
        <div
          className="absolute inset-0"
          role="group"
          aria-label="Toonhub character figurine carousel"
          style={{ zIndex: 3 }}
        >
          {IMAGES.map((image, index) => {
            const role = getRole(index);

            return (
              <div key={index} style={getItemStyle(role, isMobile)}>
                <img
                  src={image.src}
                  alt={`Toonhub character figurine ${index + 1}`}
                  draggable={false}
                  decoding="async"
                  fetchPriority={role === 'center' ? 'high' : 'auto'}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Editorial copy and carousel controls */}
        <div
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24"
          style={{ zIndex: 60, maxWidth: 320 }}
        >
          <p
            className="mb-2 text-base font-bold uppercase tracking-widest text-white sm:mb-3 sm:text-[22px]"
            style={{ opacity: 0.95, letterSpacing: '0.02em', lineHeight: 1.2 }}
          >
            Toonhub Figurines
          </p>

          <p
            className="mb-4 hidden text-xs text-white sm:mb-5 sm:block sm:text-sm"
            style={{ opacity: 0.85, lineHeight: 1.6 }}
          >
            The artwork is stunning, shipped fully prepared. The finish is a vision,
            the 3D craft is flawless. Many thanks! Wishing you the win. Order now.
          </p>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label="Previous figurine"
              onClick={() => navigate('prev')}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-transparent text-white transition-[transform,background-color] duration-150 ease-out hover:scale-[1.08] hover:bg-white/[0.12] sm:h-16 sm:w-16"
              style={{ color: '#FFFFFF' }}
            >
              <ArrowLeft size={26} strokeWidth={2.25} aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Next figurine"
              onClick={() => navigate('next')}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-transparent text-white transition-[transform,background-color] duration-150 ease-out hover:scale-[1.08] hover:bg-white/[0.12] sm:h-16 sm:w-16"
              style={{ color: '#FFFFFF' }}
            >
              <ArrowRight size={26} strokeWidth={2.25} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Discover link */}
        <div className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10" style={{ zIndex: 60 }}>
          <a
            href="#discover"
            onClick={(event) => {
              event.preventDefault();
              setIsGameOpen(true);
            }}
            aria-haspopup="dialog"
            className="flex cursor-pointer items-center whitespace-nowrap uppercase text-white no-underline opacity-95 transition-opacity duration-200 hover:opacity-100"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 'clamp(20px, 4vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              gap: '0.35em',
            }}
          >
            <span>Discover It</span>
            <ArrowRight
              className="h-5 w-5 shrink-0 sm:h-8 sm:w-8"
              strokeWidth={2.25}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
      </div>
      <GameModal open={isGameOpen} onClose={() => setIsGameOpen(false)} />
    </>
  );
}
