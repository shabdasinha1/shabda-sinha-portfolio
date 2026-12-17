import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { profile, hero } from '../../../data/profile';
import { Container } from '../../common/Container';
import { Button } from '../../common/Button';
import { SocialLinks } from '../../common/SocialLinks';
import { StatusBadge } from '../../common/StatusBadge';
import { HeroBadge } from './HeroBadge';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroStats } from './HeroStats';
import Magnet from '../../reactbits/Magnet';
import RotatingText from '../../reactbits/RotatingText';
import { useMotionEnabled } from '../../../hooks/useMotionEnabled';

export function Hero() {
  const motion = useMotionEnabled();
  return (
    <section id="home" aria-labelledby="hero-title" className="studio-hero relative isolate overflow-clip">
      <HeroBackdrop />
      <Container>
        <div className="hero-spread">
          <div className="hero-copy">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge>{profile.availability}</StatusBadge>
              <span className="folio-label">{profile.shortLocation}</span>
            </div>
            <h1 id="hero-title" aria-label={profile.name} className="display-name">
              <span>Shabda</span>
              <span>Kumar</span>
              <span>
                Sinha<span className="ink-dot">.</span>
              </span>
            </h1>
            <h2 className="hero-role">{profile.role}</h2>
            <p className="mt-2 max-w-lg text-muted">
              I’ve spent 2+ years building MERN stack applications, from React dashboards and Next.js
              storefronts to secure Node.js APIs.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnet>
                <Button href="#projects" icon={ArrowDownRight}>
                  Explore my work
                </Button>
              </Magnet>
              <Button href="#recruiter" variant="secondary" icon={ArrowUpRight}>
                Choose a resume
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <SocialLinks />
              <a className="text-sm underline" href="#contact">
                Let’s connect
              </a>
            </div>
          </div>
          <div className="identity-frame">
            <HeroBadge />
            <div className="identity-caption">
              <span className="folio-label">Engineering focus</span>
              <RotatingText
                highlight
                highlightColor="#d6ff00"
                texts={motion ? hero.rotatingTitles : hero.rotatingTitles.slice(-1)}
                auto={motion}
                loop={false}
                rotationInterval={1500}
              />
            </div>
          </div>
        </div>
        <HeroStats />
      </Container>
    </section>
  );
}
