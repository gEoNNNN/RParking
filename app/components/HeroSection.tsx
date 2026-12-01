'use client';

import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';
import { LuLogIn, LuLogOut, LuCreditCard, LuLayoutDashboard, LuArrowRight, LuSettings2, LuShieldCheck, LuClock, LuZap } from 'react-icons/lu';
import { IoSettingsOutline } from 'react-icons/io5';
import { BiSupport } from 'react-icons/bi';

export default function HeroSection() {
  const t = useTranslations('Hero');
  const tp = useTranslations('Products');
  const ti = useTranslations('SiteImages');
  const tl = useTranslations('SiteLabels');
  const featureCards = [
    {
      title: tp('entryPoint'),
      subtitle: tp('entrySubtitle'),
      icon: <LuLogIn className="w-8 h-8 text-white" />,
      href: '/products/entry-point',
    },
    {
      title: tp('exitPoint'),
      subtitle: tp('exitSubtitle'),
      icon: <LuLogOut className="w-8 h-8 text-white" />,
      href: '/products/exit-point-cardpass',
    },
    {
      title: tp('payPoint'),
      subtitle: tp('paySubtitle'),
      icon: <LuCreditCard className="w-8 h-8 text-white" />,
      href: '/products/pay-point',
    },
    {
      title: tp('backoffice'),
      subtitle: tp('backofficeSubtitle'),
      icon: <LuLayoutDashboard className="w-8 h-8 text-white" />,
      href: '/products/backoffice',
    },
  ];

  const badges = [
    {
      line1: t('badge1.l1'),
      line2: t('badge1.l2'),
      icon: <IoSettingsOutline className="w-7 h-7 text-green-600 shrink-0" />,
    },
    {
      line1: t('badge2.l1'),
      line2: t('badge2.l2'),
      icon: <LuSettings2 className="w-7 h-7 text-green-600 shrink-0" />,
    },
    {
      line1: t('badge3.l1'),
      line2: t('badge3.l2'),
      icon: <BiSupport className="w-7 h-7 text-green-600 shrink-0" />,
    },
    {
      line1: t('badge4.l1'),
      line2: t('badge4.l2'),
      icon: <LuShieldCheck className="w-7 h-7 text-green-600 shrink-0" />,
    },
    {
      line1: t('badge5.l1'),
      line2: t('badge5.l2'),
      icon: <LuClock className="w-7 h-7 text-green-600 shrink-0" />,
    },
    {
      line1: t('badge6.l1'),
      line2: t('badge6.l2'),
      icon: <LuZap className="w-7 h-7 text-green-600 shrink-0" />,
    },
  ];
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background image — starts below navbar, not full-screen height */}
      <div
        className="absolute inset-x-0 bottom-0 top-20 bg-cover bg-center"
        style={{ backgroundImage: `url('${ti('homeHeroBg')}')` }}
      />
      {/* White overlay for mobile only */}
      <div className="absolute inset-0 bg-white/85 lg:hidden pointer-events-none" />
      {/* Desktop fog over text area - copied from product pages */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 110% at 5% 45%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.98) 20%, rgba(255,255,255,0.9) 40%, rgba(255,255,255,0.6) 60%, transparent 80%)'
        }}
      />
      {/* White fog behind badges - desktop oval shape */}
      <div className="hidden lg:block absolute bottom-[-5%] left-[-10%] w-[70%] h-[60%] bg-radial-gradient from-white/95 via-white/80 to-transparent pointer-events-none rounded-full blur-3xl" style={{ background: 'radial-gradient(ellipse 80% 60% at 30% 70%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 40%, transparent 70%)' }} />

      <div className="relative z-10 w-full flex items-start min-h-[80vh] lg:min-h-[95vh] pt-24 sm:pt-28 lg:pt-8 px-5 sm:px-8 lg:pl-16 lg:pr-6 pb-16">
        {/* ── Left content ──────────────────────────────────────── */}
        <div className="w-full lg:w-[50%] pt-8 md:pt-12 lg:pt-20 pb-12">
          {/* Heading */}
          <h1 data-reveal className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-3">
            <span className="text-green-600">{tl('brandPrefix')}</span>
            <span className="text-gray-900">{tl('brandName')}</span>
          </h1>

          {/* Subtitle */}
          <h2 data-reveal data-reveal-delay="120" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug mb-5">
            {t('subtitle')}
          </h2>

          {/* Description */}
          <p data-reveal data-reveal-delay="220" className="text-gray-800 text-base md:text-lg lg:text-xl leading-relaxed mb-8 md:mb-12 max-w-lg font-medium">
            {t('description')}
          </p>

          {/* CTA buttons */}
          <div data-reveal data-reveal-delay="340" className="flex flex-wrap items-center gap-4 mb-12 md:mb-20 lg:ml-28">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-7 py-3.5 rounded-md transition-all duration-200 text-sm shadow-md shadow-green-600/25 hover:shadow-lg hover:shadow-green-600/40 hover:scale-105 active:scale-95"
            >
              {t('requestQuote')}
              <LuArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Bottom badge strip */}
          <div data-reveal data-reveal-delay="460" className="grid grid-cols-3 gap-2 sm:gap-4 w-fit">
            {badges.map((b, i) => (
              <div key={i} className="flex items-center gap-1.5 sm:gap-2 px-1.5 sm:px-2 py-1.5 rounded-lg hover:bg-white/80 transition-colors">
                {b.icon}
                <span className="text-[11px] sm:text-sm font-semibold text-gray-800 leading-tight">
                  <span>{b.line1}</span><br /><span>{b.line2}</span>
                </span>
              </div>
            ))}
          </div>

          {/* Mobile feature cards - 2 rows grid */}
          <div data-reveal data-reveal-delay="500" className="xl:hidden mt-12 grid grid-cols-2 gap-3">
            {featureCards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="flex items-center gap-3 px-3 py-3 rounded-xl bg-green-600 text-white shadow-lg hover:bg-green-500 transition-colors"
              >
                <div className="w-9 h-9 flex items-center justify-center shrink-0 bg-white/20 rounded-lg">
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm leading-tight truncate">{card.title}</p>
                  <p className="text-green-100 text-xs">{card.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Right feature cards ───────────────────────────────── */}
        <div data-reveal="fade-right" data-reveal-delay="200" className="hidden xl:flex flex-col gap-2 xl:ml-110 xl:mr-6 xl:w-64 xl:shrink-0 xl:mt-64">
          {featureCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="flex items-center gap-2 px-4 py-5 cursor-pointer transition-all duration-200 rounded-xl bg-black/65 hover:bg-black/80 backdrop-blur-sm shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-x-1"
            >
              <div className="w-11 h-11 flex items-center justify-center shrink-0">
                {card.icon}
              </div>
              <div className="flex-1 flex flex-col items-center text-center">
                <p className="text-white font-bold text-base leading-tight">{card.title}</p>
                <p className="text-gray-300 text-sm mt-0.5">{card.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
