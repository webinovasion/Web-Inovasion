import { gsap } from 'gsap';

const motion = gsap.matchMedia();

motion.add('(prefers-reduced-motion: no-preference)', () => {
  const hero = gsap.timeline({ defaults: { ease: 'power3.out' } });

  hero
    .fromTo('#hero [data-gsap-hero]:nth-child(1)', { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.45 })
    .fromTo('#hero h1', { autoAlpha: 0, y: 28, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.85, ease: 'power4.out' }, '-=0.12')
    .fromTo('#hero [data-gsap-hero]:nth-child(3)', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55 }, '-=0.3')
    .fromTo('#hero [data-gsap-hero]:nth-child(4) a', { autoAlpha: 0, y: 16, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.6)' }, '-=0.18')
    .fromTo('#hero [data-gsap-hero]:nth-child(5)', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.45 }, '-=0.2');

  return () => hero.kill();
});
