'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, Transition, Disclosure } from '@headlessui/react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  PlusIcon,
  MinusIcon,
} from '@heroicons/react/24/solid';

const VISIBLE_COUNT = 9; // show first 10; rest scroll

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

type MegaMenuProps = {
  onNavigate?: () => void;
};

type ToggleIconProps = {
  isOpen: boolean;
  catRouteActive?: boolean;
};

function ToggleIcon({ isOpen, catRouteActive }: ToggleIconProps) {
  const colorClass = isOpen || catRouteActive ? 'text-[#F26422]' : 'text-gray-900';
  return isOpen ? (
    <MinusIcon className={`h-5 w-5 transition-transform ${colorClass}`} />
  ) : (
    <PlusIcon className={`h-5 w-5 transition-transform ${colorClass}`} />
  );
}

type Category = {
  title: string;
  href: string;
  sub: string[];
  subBase?: string;
  slugMap?: Record<string, string>;
  icon?: string;
};

const categories: Category[] = [
  {
    title: 'Life Insurance Policy',
    href: '/life-insurance',
    icon: '/images/megafav.svg',
    subBase: '/life-insurance',
    sub: [
      'Term Plan',
      'ULIP',
      'Participating bonus Plan',
      'Child Plan',
      'Retirement plan',
      'Guaranteed plan',
    ],
  },
  {
    title: 'Health Insurance',
    href: '/health-insurance',
    subBase: '/health-insurance',
    icon: '/images/healthmega.svg',
    slugMap: {
      'Health Insurance – New Business': 'new-business',
      'Health Insurance – Port Business': 'port-business',
    },
    sub: ['Health Insurance – New Business', 'Health Insurance – Port Business'],
  },
  {
    title: 'Group Insurance',
    href: '/group-insurance',
    subBase: '/group-insurance',
    icon: '/images/megagrp.svg',
    slugMap: {
      'Group Term Life Insurance': 'term-life',
      'Group Health Insurance': 'health',
      'Group Personal Accident Insurance': 'personal-accidental',
      'Group Top-up Health Insurance': 'top-up-health',
    },
    sub: [
      'Group Term Life Insurance',
      'Group Health Insurance',
      'Group Personal Accident Insurance',
      'Group Top-up Health Insurance',
    ],
  },

  {
    title: 'Motor Insurance',
    href: '/motor-insurance',
    subBase: '/motor-insurance',
    icon: '/images/megacar.svg',
    slugMap: {
      'Two Wheeler Insurance': '2-wheeler-insurance',
      'Four Wheeler Car Insurance': '4-wheeler-insurance',
      'Commercial Vehicle Insurance': 'commercial-vehicle-insurance',
    },
    sub: ['Two Wheeler Insurance', 'Four Wheeler Car Insurance', 'Commercial Vehicle Insurance'],
  },
  {
    title: 'Personal Accidental Insurance',
    href: '/personal-accidental',
    subBase: '/personal-accidental',
    icon: '/images/personalmega.svg',
    slugMap: {
      'Individual Insurance': 'individual-insurance',
      // 'Group Insurance': 'group-insurance',
      'Family Insurance': 'family-insurance',
      'Student Insurance': 'student-insurance',
      'Employee Insurance': 'employee-insurance',
      'Driver & Conductor Policy': 'driver-conductor-policy',
      'Passenger Insurance': 'passenger-insurance',
      'Traffic & Travel Insurance': 'traffic-travel-insurance',
      'Accidental Death Cover': 'accidental-death-cover',
      'Permanent Total Disability (PTD) Cover': 'permanent-total-disability-cover',
      'Permanent Partial Disability (PPD) Cover': 'permanent-partial-disability-cover',
      'Temporary Total Disability (TTD) Cover': 'temporary-total-disability-cover',
      'Children Policy': 'children-insurance',
      'Senior Citizen Cover': 'senior-citizen-cover',
      'Adventure Sports Cover': 'adventure-sports-cover',
    },
    sub: [
      'Individual Insurance',
      // 'Group Insurance',
      'Family Insurance',
      'Student Insurance',
      'Employee Insurance',
      'Driver & Conductor Policy',
      'Passenger Insurance',
      'Traffic & Travel Insurance',
      'Accidental Death Cover',
      'Permanent Total Disability (PTD) Cover',
      'Permanent Partial Disability (PPD) Cover',
      'Temporary Total Disability (TTD) Cover',
      'Children Policy',
      'Senior Citizen Cover',
      'Adventure Sports Cover',
    ],
  },
  {
    title: 'Non-motor Insurance',
    // No dedicated hub page for non-motor; send crawlers and users to the
    // products listing rather than a dead '#' anchor.
    href: '/products&services',
    subBase: '',
    icon: '/images/meganonmotor.svg',
    slugMap: {
      'Fire Insurance': 'fire-insurance',
      'Marine Insurance': 'marine-insurance',
      'Home Secure Insurance': 'home-secure-insurance',
      'Trade Credit Insurance': 'credit-insurance',
      'Cyber Risk Insurance': 'cyber-risk-insurance',
      'Professional Indemnity Insurance': 'professional-indemnity',
      'Jewelry Shop Insurance': 'jewelry-shop-insurance',
      'Shop Insurance': 'shop-insurance',
      'Errors & Omissions Insurance': 'errors-omissions-insurance',
      'Boilers & Machinery Insurance': 'boilers-machinery-insurance',
      'Workmen`s Compensation Insurance': 'workmens-compensation-policy',
      'Cattle & Livestock Insurance': 'cattle-insurance',
      'Storm, Tempest, Flood & Inundation (STFI) Insurance': 'stfi-insurance',
      'Earthquake & Volcanic Activity Insurance': 'earthquake-volcano-insurance',
      'Leg Tunnel Work Insurance': 'tunnel-work-insurance',
      'Coverage for Valuable Documents Insurance': 'valuable-documents-insurance',
      'Contractor’s Plant & Machinery Insurance': 'contractor-plant-machinery-insurance',
      'Public Liability Insurance': 'public-liability-insurance',
      'Agriculture Pump Set Insurance': 'agriculture-pump-set-insurance',
      'Contractor All Risk Insurance (CAR)': 'contractor-all-risk',
      'Erection All Risk Insurance (EAR)': 'erection-all-risk',
      'Plate & Glass Insurance': 'plate-glass-insurance',
      'Fidelity Guarantee Insurance': 'fidelity-insurance',
      'Mutual Fund Assets Insurance': 'mutual-fund-assets-insurance',
      'Multimedia Liability Insurance': 'multimedia-liability-insurance',
      'Kidnap, Ransom & Extortion Insurance': 'kidnap-ransom-extortion-policy',
      'Delay in Startup Insurance- Link to Marine Cargo': 'delay-startup-insurance',
      'Crop & Agricultural Insurance': 'crop-insurance',
      'Art & Antique Insurance': 'art-insurance',
      'Farmer’s Package Insurance': 'farmer-package-policy',
      'Business Suraksha Policy': 'business-suraksha-policy',
      'Political Risk Insurance': 'political-risk-policy',
    },
    sub: [
      'Fire Insurance',
      'Marine Insurance',
      'Home Secure Insurance',
      'Trade Credit Insurance',
      'Cyber Risk Insurance',
      'Professional Indemnity Insurance',
      'Jewelry Shop Insurance',
      'Shop Insurance',
      'Errors & Omissions Insurance',
      'Boilers & Machinery Insurance',
      'Workmen`s Compensation Insurance',
      'Cattle & Livestock Insurance',
      'Storm, Tempest, Flood & Inundation (STFI) Insurance',
      'Earthquake & Volcanic Activity Insurance',
      'Leg Tunnel Work Insurance',
      'Coverage for Valuable Documents Insurance',
      'Contractor’s Plant & Machinery Insurance',
      'Public Liability Insurance',
      'Agriculture Pump Set Insurance',
      'Contractor All Risk Insurance (CAR)',
      'Erection All Risk Insurance (EAR)',
      'Plate & Glass Insurance',
      'Fidelity Guarantee Insurance',
      'Mutual Fund Assets Insurance',
      'Multimedia Liability Insurance',
      'Kidnap, Ransom & Extortion Insurance',
      'Delay in Startup Insurance- Link to Marine Cargo',
      'Crop & Agricultural Insurance',
      'Art & Antique Insurance',
      'Farmer’s Package Insurance',
      'Business Suraksha Policy',
      'Political Risk Insurance',
    ],
  },
  {
    title: 'Travel Insurance',
    href: '/travel-insurance',
    subBase: '/travel-insurance',
    icon: '/images/megatravel.svg',
    slugMap: {
      'Domestic Travel ': 'domestic-travel',
      'International Travel ': 'international-travel',
      'Single Trip Travel Insurance': 'single-trip',
      'Multi-Trip Travel': 'multi-trip',
      'Student Study Abroad': 'student-study-abroad',
      'Senior Citizen Travel': 'senior-citizen-travel',
      'Family Travel': 'family-travel',
      'Business Travel': 'business-travel',
      'Group Travel ': 'group-travel',
      'Pilgrimage Travel': 'pilgrimage-travel',
      'Adventure Travel Insurance': 'adventure-travel',
      'Cruise Travel': 'cruise-travel',
      'Schengen Travel Insurance': 'schengen-travel',
      'Medical Travel': 'medical-travel',
      'Trip Cancellation & Interruption': 'trip-cancellation',
      'Baggage Loss & Delay Cover': 'baggage-loss-delay',
      'Flight Delay & Missed Connection Cover': 'flight-delay-missed-connection',
      'Personal Liability During Travel': 'personal-liability',
      'Accidental Death & Repatriation': 'accidental-death-repatriation',
      'COVID-19 Coverage': 'covid-19-coverage',
    },
    sub: [
      'Domestic Travel',
      'International Travel',
      'Single Trip',
      'Multi-Trip Travel',
      'Student Study Abroad',
      'Senior Citizen Travel',
      'Family Travel',
      'Business Travel',
      'Group Travel',
      'Pilgrimage Travel',
      'Adventure Travel Insurance',
      'Cruise Travel',
      'Schengen Travel Insurance',
      'Medical Travel',
      'Trip Cancellation & Interruption',
      'Baggage Loss & Delay Cover',
      'Flight Delay & Missed Connection Cover',
      'Personal Liability During Travel',
      'Accidental Death & Repatriation',
      'COVID-19 Coverage',
    ],
  },
];

// Use the first category title as the single source of truth
const DEFAULT_CAT = categories[0].title;

export default function MegaMenu({ onNavigate }: MegaMenuProps) {
  const [activeSub, setActiveSub] = useState<string>(DEFAULT_CAT); // Life open by default
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname() || '';
  const [mobileOpenCat, setMobileOpenCat] = useState<string | null>(null);

  const productsActive =
    pathname === '/products&services' ||
    categories.some(
      (c) => pathname.startsWith(c.href) || (c.subBase && pathname.startsWith(c.subBase)),
    );

  const openMenu = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActiveSub(DEFAULT_CAT); // ensure Life is selected when opening
    setOpen(true);
  };

  const closeMenu = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    // small delay so moving between button and panel doesn't flicker
    timerRef.current = setTimeout(() => {
      setOpen(false);
      setActiveSub(DEFAULT_CAT); // reset to Life on close
    }, 150);
  };

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const handleNav = () => onNavigate && onNavigate();

  const getSubPath = (cat: Category, label: string) => {
    const base = cat.subBase ?? cat.href;
    const slug = cat.slugMap?.[label] ?? slugify(label);
    return `${base}/${slug}`;
  };

  return (
    <div className="relative">
      {/* ===== MOBILE & TABLET (< lg) ===== */}
      <div className="lg:hidden">
        <Disclosure>
          {({ open: topOpen }) => (
            <div>
              <Disclosure.Button
                className={`inline-flex items-center text-[18px] ${
                  topOpen || productsActive ? 'text-[#F26422]' : 'text-gray-900'
                } hover:text-[#F26422]`}
              >
                <div className="flex items-center w-full whitespace-nowrap">
                  <span>Products & Services</span>
                  <span className="ml-25">
                    <ToggleIcon isOpen={topOpen} catRouteActive={productsActive} />
                  </span>
                </div>
              </Disclosure.Button>

              <Disclosure.Panel className="mt-3 rounded-lg bg-white shadow">
                <nav>
                  {categories.map((cat) => {
                    const isOpen = mobileOpenCat === cat.title;
                    const panelId = `panel-${slugify(cat.title)}`;

                    return (
                      <div key={cat.title} className="px-3 last:border-b-0">
                        <div className="flex items-center justify-between py-3">
                          <Link
                            href={cat.href}
                            className="text-[18px] text-gray-900 hover:text-[#F26422]"
                            onClick={handleNav}
                          >
                            {cat.title}
                          </Link>

                          <button
                            type="button"
                            className="p-2 rounded hover:bg-gray-100"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() =>
                              setMobileOpenCat((prev) => (prev === cat.title ? null : cat.title))
                            }
                          >
                            <ToggleIcon isOpen={isOpen} />
                            <span className="sr-only">
                              {isOpen ? `Collapse ${cat.title}` : `Expand ${cat.title}`}
                            </span>
                          </button>
                        </div>

                        <div id={panelId} className={`${isOpen ? 'block' : 'hidden'} pb-3`}>
                          <ul className="space-y-1">
                            {cat.sub.slice(0, VISIBLE_COUNT).map((sub) => {
                              const subPath = getSubPath(cat, sub);
                              const subActive =
                                pathname === subPath || pathname.startsWith(subPath);
                              return (
                                <li key={sub}>
                                  <Link
                                    href={subPath}
                                    className={`block rounded px-3 py-2 text-[16px] ${
                                      subActive ? 'text-[#F26422]' : 'text-gray-700'
                                    } hover:text-[#F26422]`}
                                    onClick={handleNav}
                                  >
                                    {sub}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>

                          {cat.sub.length > VISIBLE_COUNT && (
                            <div
                              className="mt-2 max-h-56 overflow-y-auto rounded-md border border-gray-200
                                         [&::-webkit-scrollbar]:w-2
                                         [&::-webkit-scrollbar-thumb]:bg-gray-300
                                         [&::-webkit-scrollbar-thumb]:rounded-full
                                         [&::-webkit-scrollbar-track]:bg-transparent
                                         [scrollbar-width:thin]"
                            >
                              <ul className="space-y-1 py-1">
                                {cat.sub.slice(VISIBLE_COUNT).map((sub) => {
                                  const subPath = getSubPath(cat, sub);
                                  const subActive =
                                    pathname === subPath || pathname.startsWith(subPath);
                                  return (
                                    <li key={sub}>
                                      <Link
                                        href={subPath}
                                        className={`block px-3 py-2 text-[16px] ${
                                          subActive ? 'text-[#F26422]' : 'text-gray-700'
                                        } hover:text-[#F26422]`}
                                        onClick={handleNav}
                                      >
                                        {sub}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </nav>
              </Disclosure.Panel>
            </div>
          )}
        </Disclosure>
      </div>

      {/* ===== DESKTOP (≥ lg) ===== */}
      <Menu as="div" className="relative text-left hidden lg:block">
        <div onMouseEnter={openMenu} onMouseLeave={closeMenu}>
          <Menu.Button
            className={`inline-flex items-center font-regular ${
              open || productsActive ? 'text-[#F26422]' : 'text-gray-700'
            } hover:text-[#F26422]`}
          >
            <span>Products & Services</span>
            <ChevronDownIcon className="ml-1 h-5 w-5 text-current" />
          </Menu.Button>

          <Transition
           show={open}
  enter="transition duration-10 ease-out"
  enterFrom="opacity-0"
  enterTo="opacity-100"
  leave="transition duration-75 ease-in"
  leaveFrom="opacity-100"
  leaveTo="opacity-0"
          >
            <Menu.Items
              static
              className="fixed left-0 right-0 mt-7 border-gray-100 bg-white shadow-md p-4 z-50 rounded-b-lg
                         h-auto max-h-[70vh] overflow-hidden"
              onMouseEnter={() => timerRef.current && clearTimeout(timerRef.current)}
              onMouseLeave={closeMenu}
            >
              {/* Centered container for stable layout at lg and ultra-wide screens */}
              <div className="grid grid-cols-12 gap-6 max-w-screen-2xl w-full mx-auto px-4 lg:px-6 h-full min-h-0">
                {/* LEFT: categories */}
                <div className="col-span-4">
                  <ul className="space-y-2">
                    {categories.map((cat) => {
                      const catActive = activeSub === cat.title;
                      return (
                        <li
                          key={cat.title}
                          className={`flex justify-between items-center text-left py-1 cursor-pointer ${
                            catActive ? 'text-[#F26422]' : 'text-gray-900'
                          }`}
                          onMouseEnter={() => setActiveSub(cat.title)}
                          onFocus={() => setActiveSub(cat.title)}
                        >
                          <Link href={cat.href} className="block">
                            <span className="flex items-center gap-2">
                              {cat.icon && (
                                <Image
                                  src={cat.icon}
                                  alt={`${cat.title} icon`}
                                  width={20}
                                  height={20}
                                  className="inline-block"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{cat.title}</span>
                            </span>
                          </Link>
                          {catActive && (
                            <ArrowRightIcon className="h-4 w-4 text-[#F26422]" aria-hidden="true" />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* RIGHT: show current category’s sub list (no 'Home' injected) */}
                <div className="col-span-8 h-full min-h-0">
                  {categories.map((cat) => {
                    if (activeSub !== cat.title) return null;

                    const firstList = cat.sub.slice(0, VISIBLE_COUNT);
                    const restList = cat.sub.slice(VISIBLE_COUNT);

                    return (
                      <div key={cat.title} className="grid grid-cols-12 gap-6 h-full min-h-0">
                        {/* First 10 items, no scroll */}
                        <ul className="col-span-5 space-y-1 self-start min-w-0">
                          {firstList.map((sub) => {
                            const subPath = getSubPath(cat, sub);
                            const subActive =
                              pathname === subPath || pathname.startsWith(subPath);
                            return (
                              <li
                                key={sub}
                                className={`px-2 py-1 cursor-pointer text-[14px] whitespace-normal break-words ${
                                  subActive ? 'text-[#F26422]' : 'text-gray-900'
                                } hover:text-[#F26422]`}
                              >
                                <Link href={subPath} className="block">
                                  {sub}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>

                        {/* Remaining items with vertical scroll only */}
                        <div
                          className={`col-span-7 min-h-0 ${
                            restList.length ? 'max-h-[40vh] overflow-y-auto overflow-x-hidden' : ''
                          } 
                            [&::-webkit-scrollbar]:w-2
                            [&::-webkit-scrollbar-thumb]:bg-gray-300
                            [&::-webkit-scrollbar-thumb]:rounded-full
                            [&::-webkit-scrollbar-track]:bg-transparent
                            [scrollbar-width:thin]`}
                        >
                          {restList.length > 0 && (
                            <ul className="space-y-1 pr-2 min-w-0">
                              {restList.map((sub) => {
                                const subPath = getSubPath(cat, sub);
                                const subActive =
                                  pathname === subPath || pathname.startsWith(subPath);
                                return (
                                  <li
                                    key={sub}
                                    className={`px-2 py-1 cursor-pointer text-[14px] whitespace-normal break-words ${
                                      subActive ? 'text-[#F26422]' : 'text-gray-900'
                                    } hover:text-[#F26422]`}
                                  >
                                    <Link href={subPath} className="block">
                                      {sub}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Menu.Items>
          </Transition>
        </div>
      </Menu>
    </div>
  );
}
