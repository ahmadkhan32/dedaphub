'use client';
import { useState, useRef, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';

export function usePlayback() {
  const [available, setAvailable] = useState(false);
  const [still, setStill] = useState(true);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const network = navigator.connection;
    let inView = false;
    function update() {
      setVisible(inView && !document.hidden);
      setStill(motion.matches);
      setAvailable(
        !motion.matches && !network?.saveData && !['slow-2g', '2g', '3g'].includes(network?.effectiveType),
      );
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(ref.current);
    update();
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    network?.addEventListener('change', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
      network?.removeEventListener('change', update);
    };
  }, []);
  return {
    ref,
    paused,
    setPaused,
    playing: available && visible && !paused,
    rotate: visible && !still && !paused,
    still,
    available,
  };
}
export function Film({ slide }) {
  const [ready, setReady] = useState(false);
  return (
    <video
      key={slide.video}
      className={ready ? 'playing' : ''}
      aria-hidden="true"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      src={slide.video}
      onPlaying={() => setReady(true)}
      onError={() => setReady(false)}
    />
  );
}
export default function UniversityVideo({ university: u }) {
  const { ref, paused, setPaused, available, playing } = usePlayback();
  return (
    <div className="cover" ref={ref}>
      <img alt="" src={u.poster} fetchPriority="high" />
      {u.video && playing && <Film slide={u} />}
      {u.video && available && (
        <button
          className="disc"
          type="button"
          aria-label={paused ? 'Play video' : 'Pause video'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </div>
  );
}
