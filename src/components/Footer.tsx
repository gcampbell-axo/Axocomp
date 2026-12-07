import React from 'react';
import { CLINIC_INFO, FOOTER_NAV } from '../data/axocompData';
import type { ViewId } from '../types/axocomp';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, view: ViewId) => {
    e.preventDefault();
    onNavigate(view);
  };

  return (
    <footer className="bg-[#E8590C] text-[#13294B]">
      <div className="max-w-[1180px] mx-auto px-[clamp(18px,4vw,40px)] py-[22px] flex flex-col gap-3.5 text-[14px] font-medium">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center flex-wrap gap-x-6 gap-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-x-5 gap-y-1.5">
            <a
              href="#home"
              onClick={(e) => handleNav(e, 'home')}
              className="font-display font-extrabold text-[24px] tracking-[-0.05em] leading-none text-[#13294B] whitespace-nowrap shrink-0"
            >
              axocomp
            </a>
            <span>
              Workers&rsquo; Comp &amp; Personal Injury Neurology &middot;{' '}
              {CLINIC_INFO.fullAddress}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold">
            <a
              href={CLINIC_INFO.phoneHref}
              className="text-[#13294B] hover:underline tabular-nums whitespace-nowrap"
            >
              Ph {CLINIC_INFO.phone}
            </a>
            <span className="tabular-nums whitespace-nowrap">
              Fax {CLINIC_INFO.fax}
            </span>
            <a
              href={CLINIC_INFO.tollFreeHref}
              className="text-[#13294B] hover:underline whitespace-nowrap"
            >
              {CLINIC_INFO.tollFree}
            </a>
          </div>
        </div>

        <div className="pt-3 border-t border-[#13294B]/18 flex flex-col sm:flex-row sm:justify-between sm:items-center flex-wrap gap-x-6 gap-y-2">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-[18px] gap-y-1.5">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNav(e, item.id)}
                className="font-medium text-[#13294B] hover:underline whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span className="whitespace-nowrap shrink-0">&copy; 2026 Axocomp</span>
        </div>
      </div>
    </footer>
  );
}
