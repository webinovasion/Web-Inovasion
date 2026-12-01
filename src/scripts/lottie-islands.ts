const canvases = Array.from(document.querySelectorAll<HTMLCanvasElement>('canvas[data-lottie]'));

if (canvases.length && 'IntersectionObserver' in window) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const players = new Map<HTMLCanvasElement, { play: () => void; pause: () => void }>();

  const observer = new IntersectionObserver(async (entries) => {
    for (const entry of entries) {
      const canvas = entry.target;
      if (!(canvas instanceof HTMLCanvasElement)) continue;

      let player = players.get(canvas);
      if (!player && entry.isIntersecting) {
        const source = canvas.dataset.lottie;
        if (!source) continue;

        try {
          const [{ DotLottie }, response] = await Promise.all([
            import('@lottiefiles/dotlottie-web'),
            fetch(source),
          ]);
          if (!response.ok) throw new Error(`Could not load animation: ${response.status}`);

          const animationData = await response.json();
          DotLottie.setWasmUrl('/assets/dotlottie/dotlottie-player.wasm');
          const instance = new DotLottie({
            canvas,
            data: animationData,
            autoplay: !reducedMotion,
            loop: !reducedMotion,
            renderConfig: { freezeOnOffscreen: true, autoResize: true },
          });
          const revealPlayer = () => {
            const buffer = instance.buffer;
            if (!buffer) return;

            for (let index = 3; index < buffer.length; index += 4) {
              if (buffer[index] > 0) {
                canvas.parentElement?.classList.add('lottie-rendered');
                instance.removeEventListener('render', revealPlayer);
                return;
              }
            }
          };
          instance.addEventListener('render', revealPlayer);
          instance.addEventListener('loadError', (event) => {
            console.error('Lottie animation could not be loaded.', event.error);
          });
          player = { play: () => instance.play(), pause: () => instance.pause() };
          players.set(canvas, player);
        } catch (error) {
          console.error('Lottie animation could not be initialized.', error);
        }
      }

      if (player) {
        if (entry.isIntersecting && !reducedMotion) player.play();
        else player.pause();
      }
    }
  }, { rootMargin: '120px' });

  canvases.forEach((canvas) => observer.observe(canvas));
}
