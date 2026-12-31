'use client';

import { useEffect, useRef } from 'react';

// The featured card's picture of WispOS Desktop: the same loop film as the
// wisp-os.com home hero (wisp-os-site public/media/desktop/desktop-loop.mp4,
// re-encoded to 1280x720 here). You ask Wisper for a spring menu page, her light
// flies into the window, the status pill says what she's on, the page is written
// part by part in front of you, and a two-finger swipe flicks the window away.
// Visitors who ask for reduced motion get the still poster instead.
const FILM = '/media/wispos-desktop-loop.mp4';
const POSTER = '/media/wispos-desktop-loop-poster.jpg';

export default function DesktopMock() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Only play while the card is on screen, and never for reduced motion.
    let visible = false;
    const sync = () => {
      if (visible && !reduce.matches) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(video);
    reduce.addEventListener('change', sync);
    return () => {
      io.disconnect();
      reduce.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div className="dfilm">
      <video
        ref={ref}
        src={FILM}
        poster={POSTER}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="WispOS Desktop on a loop: you ask Wisper for a spring menu page and a window opens beside her chat. Her light flies into the window, the status pill says what she's on, she writes each part of the page where you can see it, then a two-finger swipe flicks the window away."
      />
    </div>
  );
}
