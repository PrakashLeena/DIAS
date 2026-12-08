'use client';

// Home hero: the original photo slider, with the headline centred.
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { homeUi } from '@/lib/i18n/home-ui';
import { INSTAGRAM_URL } from '@/lib/contact';
import { InstagramIcon } from './icons';
import { BRAND } from '@/lib/seo';

const SLIDES = [1, 2, 3, 4].map((n) => `/images/image-slider/slide-0${n}.webp`);
const SLIDE_MS = 6500;

export default function HomeHero() {
  const [slide, setSlide] = useState(0);
  const hero = homeUi.ta.hero;
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="stages"
      aria-label="Home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink-900 pb-[calc(var(--action-bar-h)+1.5rem)] pt-36 sm:pb-16 sm:pt-28"
    >
      {SLIDES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          quality={75}
          priority={i === 0}
          draggable={false}
          className={`sd-slide${slide === i ? ' sd-slide-on' : ''}`}
          style={{ objectFit: 'cover', opacity: slide === i ? 1 : 0, pointerEvents: 'none' }}
        />
      ))}
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(20,8,10,.62), rgba(20,8,10,.35) 70%), linear-gradient(0deg, rgba(20,8,10,.6), transparent 35%)' }} />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-5" style={{ color: 'var(--text-on-dark)' }}>
        <p className="sd-hero-deco sd-hero-eyebrow mb-3.5 text-[12px] font-medium uppercase tracking-[.22em]" style={{ color: 'var(--gold-300)' }}>
          {hero.eyebrow}
        </p>
        <h1 className="sd-hero-title sd-hero-deco m-0 text-[clamp(44px,6vw,88px)] leading-none" style={{ color: 'var(--text-on-dark)', fontWeight: 500 }}>
          {hero.title[0]}
          <i style={{ color: 'var(--flame-200)' }}>{hero.title[1]}</i>
          <span className="mt-4 block font-sans text-[clamp(15px,2vw,19px)] font-medium leading-snug tracking-wide" style={{ color: 'var(--gold-300)' }}>
            {BRAND.ta} · மன்னார் மாவட்டம்
            <span className="block text-[0.85em] font-normal opacity-90">{BRAND.en} — Panthal &amp; decoration, Mannar District</span>
          </span>
        </h1>
        <div className="mt-7 flex w-full max-w-md flex-wrap justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:gap-3">
          <button type="button" className="btn btn-gold touch-manipulation" onClick={() => go('categories')}>
            சேவைகளைப் பார்க்க <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" className="btn btn-glass touch-manipulation" onClick={() => go('reviews')}>
            மதிப்புரைகள்
          </button>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View our photos on Instagram (@watsondecorations)"
          className="group mt-4 inline-flex max-w-full touch-manipulation items-center gap-3 rounded-2xl border border-[rgba(242,210,122,0.45)] bg-[rgba(30,17,20,0.58)] px-4 py-2.5 text-left text-[#FFF8EC] shadow-glass backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(242,210,122,0.85)] hover:bg-[rgba(30,17,20,0.75)] hover:shadow-[0_0_24px_rgba(242,190,80,0.28)] active:scale-[0.97] sm:mt-5 sm:rounded-full sm:px-5"
        >
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            style={{ background: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
            aria-hidden="true"
          >
            <InstagramIcon className="h-4 w-4" />
          </span>
          <span className="min-w-0 leading-snug">
            <span className="block text-[13px] font-medium tracking-wide text-[#FFF8EC] sm:text-[14px]">
              புகைப்படங்களைப் பார்க்க · View Photos on Instagram
            </span>
            <span className="block text-[11.5px] font-normal tracking-wide text-gold-300/90">
              @watsondecorations
            </span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-gold-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--action-bar-h)+0.65rem)] z-10 flex justify-center gap-2 sm:bottom-6" aria-hidden>
        {SLIDES.map((_, i) => (
          <span key={i} className="h-1.5 rounded-full transition-all duration-500" style={{ width: slide === i ? 28 : 8, background: slide === i ? 'var(--gold-300)' : 'rgba(255,248,236,.4)' }} />
        ))}
      </div>
    </section>
  );
}
