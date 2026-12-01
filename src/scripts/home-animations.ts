import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();

motion.add('(prefers-reduced-motion: no-preference)', () => {
  const hero = gsap.timeline({ defaults: { ease: 'power3.out' } });
  hero
    .fromTo('#hero [data-gsap-hero]:nth-child(1)', { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.45 })
    .fromTo('#hero h1', { autoAlpha: 0, y: 28, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.85, ease: 'power4.out' }, '-=0.12')
    .fromTo('#hero [data-gsap-hero]:nth-child(3)', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55 }, '-=0.3')
    .fromTo('#hero [data-gsap-hero]:nth-child(4) a', { autoAlpha: 0, y: 16, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.6)' }, '-=0.18')
    .fromTo('#hero [data-gsap-hero]:nth-child(5)', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.45 }, '-=0.2');

  gsap.utils.toArray<HTMLElement>('main section h2').forEach((heading) => {
    gsap.fromTo(
      heading,
      { autoAlpha: 0, y: 24, clipPath: 'inset(0 0 100% 0)' },
      {
        autoAlpha: 1,
        y: 0,
        clipPath: 'inset(0 0 0% 0)',
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
      },
    );
  });

  const revealCards = gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]');
  if (revealCards.length) {
    ScrollTrigger.batch(revealCards, {
      start: 'top 88%',
      interval: 0.08,
      batchMax: 4,
      once: true,
      onEnter: (elements) => gsap.fromTo(
        elements,
        { autoAlpha: 0, y: 28, scale: 0.985 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.11, ease: 'power3.out', clearProps: 'all' },
      ),
    });
  }

  const serviceCards = gsap.utils.toArray<HTMLElement>('#services article');
  serviceCards.forEach((card) => {
    const icon = card.querySelector<HTMLElement>('.lottie-icon-frame');
    card.addEventListener('pointerenter', () => {
      gsap.to(card, { y: -5, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
      if (icon) gsap.to(icon, { scale: 1.12, rotation: 5, duration: 0.38, ease: 'back.out(2)', overwrite: 'auto' });
    });
    card.addEventListener('pointerleave', () => {
      gsap.to(card, { y: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      if (icon) gsap.to(icon, { scale: 1, rotation: 0, duration: 0.4, ease: 'elastic.out(1, 0.55)', overwrite: 'auto' });
    });
  });

  return () => hero.kill();
});
