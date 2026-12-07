import { lazy, Suspense, useState } from 'react';
import { Hand, MapPin } from 'lucide-react';
import badgeBack from '../../../assets/images/badge-back.jpg';
import badgeFront from '../../../assets/images/badge-front.jpg';
import portrait from '../../../assets/images/portrait.webp';
import smallPortrait from '../../../assets/images/portrait-480.webp';
import { profile } from '../../../data/profile';
import { useMotionEnabled } from '../../../hooks/useMotionEnabled';

// Three.js (~140 KB gzipped) ships in its own chunk, fetched only once the page has settled.
const Lanyard = lazy(() => import('../../reactbits/Lanyard'));

const supportsWebGL2 = () => {
  try {
    const context = document.createElement('canvas').getContext('webgl2');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
};

function Portrait() {
  return (
    <img
      src={portrait}
      srcSet={smallPortrait + ' 480w, ' + portrait + ' 720w'}
      sizes="(max-width: 700px) 90vw, (max-width: 1100px) 40vw, 430px"
      fetchPriority="high"
      alt="Shabda Kumar Sinha"
      width="720"
      height="1035"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
    />
  );
}

/**
 * The portrait switches to the optional WebGL2 badge on activation. Lanyard draws a
 * Three.js ID badge on a lanyard that hangs, sways and can be grabbed and flung.
 * The badge textures (design/badge.html) carry the same portrait, name and role.
 */
export function HeroBadge() {
  const [show3D, setShow3D] = useState(false);

  const enabled = useMotionEnabled();
  const [available, setAvailable] = useState(true);
  function toggleBadge() {
    if (!show3D && !supportsWebGL2()) {
      setAvailable(false);
      return;
    }
    setShow3D(!show3D);
  }

  return (
    <figure
      aria-label={`Portrait of ${profile.name}${show3D ? ' on a 3D ID badge that can be dragged and swung' : ''}`}
      className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(120%_70%_at_50%_0%,var(--glow-a),transparent_65%),radial-gradient(90%_60%_at_80%_100%,var(--glow-b),transparent_70%)] bg-surface-muted md:aspect-auto md:min-h-[34rem]"
    >
      {show3D && enabled ? (
        <Suspense fallback={<Portrait />}>
          <Lanyard
            frontImage={badgeFront}
            backImage={badgeBack}
            cardColor="#0a0a0c"
            strapColor="#8da414"
            strapWidth={0.55}
            strapLength={0.42}
            size={0.62}
            finish="glossy"
            metal="silver"
            breeze={0.35}
            className="absolute inset-0"
          />
        </Suspense>
      ) : (
        <Portrait />
      )}

      <figcaption className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
        <MapPin className="size-3.5" strokeWidth={2} aria-hidden="true" />
        {profile.shortLocation}
      </figcaption>

      {available && enabled && (
        <button className="badge-toggle" aria-pressed={show3D} onClick={toggleBadge}>
          {show3D ? 'View portrait' : 'Activate 3D badge'} ↗
        </button>
      )}
      {!available && <span role="status" className="badge-toggle">3D unavailable on this device</span>}
      {show3D && enabled && (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-1/2 h-fit inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white backdrop-blur-md"
        >
          <Hand className="size-3.5" strokeWidth={2} />
          Drag the badge
        </p>
      )}
    </figure>
  );
}
