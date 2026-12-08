'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from './SiteProvider';
import { CallButtons, WhatsAppButton } from './Contact';
import { WriteGoogleReviewLink } from './Reviews';
import { InstagramIcon } from './icons';
import { INSTAGRAM_URL } from '@/lib/contact';

export default function Footer() {
  const { site } = useSite();
  return (
    <footer className="bg-maroon-900 py-10 text-[#FFF8EC]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-5 px-4 text-center">
        <p className="font-display text-2xl font-semibold">
          {site.name.ta} <span className="text-base font-normal text-[#FFF8EC]/70">· {site.name.en}</span>
        </p>
        <p className="text-sm text-[#FFF8EC]/75">உடனடித் தொடர்புக்கு / Contact the owner directly</p>
        <div className="flex flex-wrap justify-center gap-2">
          <CallButtons className="justify-center" />
          <WhatsAppButton className="min-h-[46px]">
            <span className="text-left leading-tight">
              <span className="block text-[11px] font-medium opacity-90">வாட்ஸ்அப் / Chat on</span>
              <span className="block">WhatsApp</span>
            </span>
          </WhatsAppButton>
        </div>
        <div className="flex w-full max-w-xs flex-col items-center gap-2.5">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View our photos on Instagram (@watsondecorations)"
            className="btn btn-glass group min-h-[50px] w-full justify-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(242,210,122,0.65)]"
          >
            <InstagramIcon className="h-5 w-5 text-gold-300 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
            <span>View Photos on Instagram</span>
            <ArrowUpRight className="h-4 w-4 text-gold-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
          <WriteGoogleReviewLink className="btn btn-glass min-h-[50px] w-full" />
        </div>
        <Link href="/rating" className="text-[13.5px] font-medium text-gold-300 underline">
          மதிப்புரைகள் / Customer reviews
        </Link>
        <Link href="/admin" className="mt-2 text-[12.5px] text-[#FFF8EC]/50 underline hover:text-[#FFF8EC]">
          நிர்வாகம் / Admin
        </Link>
      </div>
    </footer>
  );
}
