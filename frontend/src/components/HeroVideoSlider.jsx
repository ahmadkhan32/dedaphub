'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Film, usePlayback } from './UniversityVideo';
const pad = (n) => String(n).padStart(2, '0');
export default function HeroVideoSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(null);
  const { ref, playing, rotate, paused, setPaused, still, available } = usePlayback();
  const slide = slides[index],
    count = slides.length;
  function go(next) {
    if (index !== next) {
      setPrevious(index);
      setIndex(next);
    }
  }
  useEffect(() => {
    if (previous === null) return;
    const timer = setTimeout(() => setPrevious(null), 760);
    return () => clearTimeout(timer);
  }, [index, previous]);
  useEffect(() => {
    if (rotate && count > 1) {
      const timer = setTimeout(() => go((index + 1) % count), 7000);
      return () => clearTimeout(timer);
    }
  }, [index, rotate, count]);
  const destination = new URL(slide.url, 'https://dedaphub.vercel.app').pathname.replace(/\/+$/, '');
  const [secondary, third] = [
    ['Find Your Programme', '/programmes'],
    ['Apply Now', '/apply-now'],
    ['Explore Universities', '/universities'],
  ].filter(([, path]) => destination !== path);
  const heading = slide.heading.split(' ');
  const end = heading.splice(index === 0 ? -2 : -1).join(' ');
  return (
    <section className="cinema" aria-label="Study in Malaysia" aria-roledescription="carousel" ref={ref}>
      {previous !== null && (
        <div className="scene previous" aria-hidden="true">
          <picture>
            {slides[previous].mobile && (
              <source media="(max-width: 700px)" srcSet={slides[previous].mobile} />
            )}
            <img src={slides[previous].poster} alt="" />
          </picture>
        </div>
      )}
      <div className="scene" key={index} aria-hidden="true">
        <picture>
          {slide.mobile && <source media="(max-width: 700px)" srcSet={slide.mobile} />}
          <img src={slide.poster} fetchPriority="high" alt="" />
        </picture>
        {playing && slide.video && <Film slide={slide} />}
      </div>
      <div className="wrap stage">
        <div className="intro" key={index}>
          <div className="eyebrow">International admissions</div>
          <h1>
            {heading.join(' ')} <em>{end}</em>
          </h1>
          <p>{slide.description}</p>
          <div className="actions">
            <Link className="btn-gold" href={slide.url}>
              {slide.button || 'Explore Universities'} <ArrowRight size={18} />
            </Link>
            <Link className="btn-outline-white" href={secondary[1]}>
              {secondary[0]}
            </Link>
            <Link className="third-link" href={third[1]}>
              {third[0]} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="control-row">
          {count > 1 && (
            <div className="bullets">
              {slides.map((s, i) => (
                <button
                  key={i}
                  aria-label={'Go to slide ' + (i + 1)}
                  aria-current={index === i}
                  onClick={() => go(i)}
                />
              ))}
            </div>
          )}
          <div className="controls">
            {count > 1 && (
              <>
                <span>
                  {pad(index + 1)} <small>/ {pad(count)}</small>
                </span>
                <button
                  className="disc"
                  aria-label="Previous slide"
                  onClick={() => go((index + count - 1) % count)}
                >
                  <ChevronLeft />
                </button>
              </>
            )}
            {!still && (count > 1 || (available && slide.video)) && (
              <button
                className="disc"
                aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
            {count > 1 && (
              <button className="disc" aria-label="Next slide" onClick={() => go((index + 1) % count)}>
                <ChevronRight />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
