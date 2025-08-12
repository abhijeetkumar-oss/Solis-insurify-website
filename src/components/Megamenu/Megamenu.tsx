'use client';

import { Fragment, useRef, useState } from 'react';
import { Menu, Transition, Disclosure } from '@headlessui/react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRightIcon, ChevronDownIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/solid';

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

/** Category type now supports subBase, slugMap, and optional icon */
type Category = {
  title: string;
  href: string;                 // parent link
  sub: string[];                // submenu labels
  subBase?: string;             // base for sub links (e.g. '/life')
  slugMap?: Record<string, string>; // label -> slug override
  icon?: string;                // optional icon path (e.g. '/images/life.png')
};

export default function MegaMenu({ onNavigate }: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  const [activeSub, setActiveSub] = useState<string>('Life Insurance');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname() || '';

  // which category panel is open on mobile/tablet (single-open)
  const [mobileOpenCat, setMobileOpenCat] = useState<string | null>(null);

  const lifeSlugMap: Record<string, string> = {
    'Term Plan': 'term-plan',
    'ULIP (Unit Linked Insurance Plan )': 'ulip',
    'Participating Plans (Bonus Plans)': 'participating-bonus-plan',
    'Child Plan': 'child-plan',
    'Retirement': 'retirement-plan',
    'Guaranteed plan': 'guaranteed-plan',
  };

  const categories: Category[] = [
    // LIFE
    {
      title: 'Life Insurance',
      href: '/life/life-insurance',
      icon: '/images/megafav.svg',
      subBase: '/life',
      slugMap: lifeSlugMap,
      sub: [
        'Term Plan',
        'ULIP (Unit Linked Insurance Plan )',
        'Participating Plans (Bonus Plans)',
        'Child Plan',
        'Retirement',
        'Guaranteed plan',
      ],
    },

    // HEALTH
    {
      title: 'Health Insurance',
      href: '/health',
      subBase: '/health',
      icon: '/images/healthmega.svg',
      slugMap: {
        'Health (Port Business)': 'port-business',
        'Health (New Business)': 'new-business',
      },
      sub: ['Health (Port Business)', 'Health (New Business)'],
    },

    // GROUP
    {
      title: 'Group Insurance',
      href: '/group',
      subBase: '/group',
         icon: '/images/megagrp.svg',
      slugMap: {
        'Term life': 'term-life',
        'Top-up health': 'top-up-health',
        'Personal Accidental': 'personal-accidental',
        'Topup health': 'top-up-health',
      },
      sub: ['Term life', 'Health', 'Personal Accidental', 'Top-up health'],
    },

    // MOTOR
    {
      title: 'Motor Insurance',
      href: '/motor',
      subBase: '/motor',
      icon: '/images/megacar.svg',
      slugMap: {
        '2 Wheeler': '2-wheeler-insurance',
        '4 Wheeler': '4-wheeler-insurance',
        'Commercial': 'commercial-vehicle-insurance',
      },
      sub: ['2 Wheeler', '4 Wheeler', 'Commercial'],
    },

    // PERSONAL ACCIDENTAL
    {
      title: 'Personal Accidental Insurance',
      href: '/personal-accidental',
      subBase: '/personal-accidental',
      icon: '/images/personalmega.svg',
      sub: [
        'Individual Insurance','Group Insurance','Family Insurance','Student Insurance','Employee Insurance',
        'Driver & Conductor Policy','Passenger Insurance','Traffic/Travel Insurance','Accidental Death Cover',
        'Permanent Total Disability (PTD) Cover','Permanent Partial Disability (PPD) Cover',
        'Temporary Total Disability (TTD) Cover','Children’s Policy','Senior Citizen Cover','Adventure Sports Cover',
      ],
    },

    // NON-MOTOR
    {
      title: 'Non-motor Insurance',
      href: '/non-motor',
      subBase: '/non-motor',
         icon: '/images/meganonmotor.svg',
      sub: [
        'Fire','Marine','Home secure','Credit Insurance','Cyber Risk Insurance','Professional indemnity',
        'Jewelry shop Insurance','Shop Insurance','Errors & Omissions','Boilers & machinery','Workmen`s compensation policy',
        'Cattle Insurance','STFI (Storm, Tempest, flood, Inundation)','Earthquake, Volcanic activity','Leg tunnel work',
        'Coverage for valuable documents','Contractor Plant in Machinery insurance','Public liability insurance',
        'Agriculture Pump set policy','Contractor all risk insurance (CAR)','Election all risk insurance (EAR)',
        'Plant glass insurance policy','Fidelity insurance','Mutual fund asserts insurance','Multimedia liability insurance',
        'Kidnap/Ransom & extortion policy','Delay in startup insurance- link to marine cargo','Crop insurance policy',
        'Art Insurance Policy','Farmer package policy','Business Suraksha Policy','Political Risk Policy',
      ],
    },

    // TRAVEL
    {
      title: 'Travel Insurance',
      href: '/travel',
      subBase: '/travel',
      icon: '/images/megatravel.svg',
      sub: [
        'Domestic Travel Insurance','International Travel Insurance','Single Trip Travel Insurance','Multi-Trip Travel Insurance',
        'Student Travel Insurance','Senior Citizen Travel Insurance','Family Travel Insurance','Business Travel Insurance',
        'Group Travel Insurance','Pilgrimage Travel Insurance','Adventure Travel Insurance',
        'Cruise Travel Insurance','Schengen Travel Insurance','Medical Travel Insurance','Trip Cancellation & Interruption Insurance',
        'Baggage Loss & Delay Cover','Flight Delay & Missed Connection Cover','Personal Liability During Travel',
        'Accidental Death & Repatriation Cover','Travel Insurance for COVID-19',
      ],
    },
  ];

  // highlight top-level if current path hits any parent or its subBase
  const productsActive =
    pathname === '/products&services' ||
    categories.some((c) => pathname.startsWith(c.href) || (c.subBase && pathname.startsWith(c.subBase)));

  const openMenu = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setOpen(true);
  };
  const closeMenu = () => {
    timerRef.current = setTimeout(() => {
      setOpen(false);
      setActiveSub('Life Insurance');
    }, 200);
  };

  const isCatRouteActive = (href: string, subBase?: string) =>
    pathname === href || pathname.startsWith(href) || (subBase ? pathname.startsWith(subBase) : false);

  const handleNav = () => onNavigate && onNavigate();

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
                <span>Products & Services</span>
                <span className="ml-1">
                  <ToggleIcon isOpen={topOpen} catRouteActive={productsActive} />
                </span>
              </Disclosure.Button>

              <Disclosure.Panel className="mt-3 rounded-lg bg-white shadow">
                <nav>
                  {categories.map((cat) => {
                    const isOpen = mobileOpenCat === cat.title;
                    const catRouteActive = isCatRouteActive(cat.href, cat.subBase);
                    const panelId = `panel-${slugify(cat.title)}`;

                    return (
                      <div key={cat.title} className="px-3 last:border-b-0">
                        <div className="flex items-center justify-between py-3">
                          <Link
                            href={cat.href}
                            className={`text-[18px] ${catRouteActive ? 'text-[#F26422]' : 'text-gray-900'} hover:text-[#F26422]`}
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
                            <ToggleIcon isOpen={isOpen} catRouteActive={catRouteActive} />
                            <span className="sr-only">
                              {isOpen ? `Collapse ${cat.title}` : `Expand ${cat.title}`}
                            </span>
                          </button>
                        </div>

                        <div id={panelId} className={`${isOpen ? 'block' : 'hidden'} pb-3`}>
                          <ul className="space-y-1">
                            {cat.sub.map((sub) => {
                              const baseForSubs = cat.subBase ?? cat.href;
                              const slug = cat.slugMap?.[sub] ?? slugify(sub);
                              const subPath = `${baseForSubs}/${slug}`;
                              const subActive = pathname === subPath || pathname.startsWith(subPath);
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
      <Menu as="div" className="relative text-left hidden lg:block ">
        <div onMouseEnter={openMenu} onMouseLeave={closeMenu}>
          <Menu.Button
            className={`inline-flex items-center font-medium ${
              open || productsActive ? 'text-[#F26422]' : 'text-gray-800'
            } hover:text-[#F26422]`}
          >
            <span>Products & Services</span>
            <ChevronDownIcon className="ml-1 h-5 w-5 text-current" />
          </Menu.Button>

          <Transition
            as={Fragment}
            show={open}
            enter="transition duration-150 ease-out"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="transition duration-100 ease-in"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Menu.Items
              static
              className="fixed inset-x-0 mt-7 bg-white shadow-md p-4 h-[400px] z-50 rounded-b-lg"
              onMouseEnter={() => timerRef.current && clearTimeout(timerRef.current)}
              onMouseLeave={closeMenu}
            >
              <div className="grid grid-cols-12 gap-4 h-full max-w-7xl mx-auto px-6 lg:px-8">
                {/* LEFT: Category List (icon to the right of the text, inside Link) */}
                <ul className="col-span-4 space-y-2 pr-2 overflow-y-auto">
                  {categories.map((cat) => {
                    const routeActive = isCatRouteActive(cat.href, cat.subBase);
                    const catActive = routeActive || activeSub === cat.title || cat.title === 'Life Insurance';

                    return (
                      <li
                        key={cat.title}
                        className={`flex justify-between items-center px-24 text-left py-1 cursor-pointer ${
                          catActive ? 'text-[#F26422]' : 'text-gray-900'
                        } hover:text-[#F26422]`}
                        onMouseEnter={() => setActiveSub(cat.title)}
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
                        {catActive && <ArrowRightIcon className="h-4 w-4 text-[#F26422]" aria-hidden="true" />}
                      </li>
                    );
                  })}
                </ul>

                {/* MIDDLE: Subcategory Panel */}
                <div className="col-span-4 pl-2 max-h-full overflow-y-auto no-scrollbar">
                  {categories.map((cat) =>
                    activeSub === cat.title ? (
                      <ul key={cat.title} className="space-y-1">
                        {cat.sub.map((sub) => {
                          const baseForSubs = cat.subBase ?? cat.href;
                          const slug = cat.slugMap?.[sub] ?? slugify(sub);
                          const subPath = `${baseForSubs}/${slug}`;
                          const subActive = pathname === subPath || pathname.startsWith(subPath);

                          return (
                            <li
                              key={sub}
                              className={`px-2 py-1 cursor-pointer text-[14px] ${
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
                    ) : null
                  )}
                </div>

                {/* RIGHT: Image — desktop only */}
                <div className="relative col-span-4 hidden lg:block">
                  <div className="absolute inset-0">
                    <Image
                      src="/images/megaimg.jpg"
                      alt="Products & Services"
                      fill
                      priority
                    />
                  </div>
                </div>
              </div>
            </Menu.Items>
          </Transition>
        </div>
      </Menu>
    </div>
  );
}
