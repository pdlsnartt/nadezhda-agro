import { ArrowRight, ChevronRight, Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";
import DirectionCard from "../components/DirectionCard";
import ProductCalculator from "../components/ProductCalculator";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageProvider";
import { advantageKeys, directions } from "../data/company";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="hero-field on-dark clip-diagonal min-h-[calc(100vh-80px)] pb-24 pt-24 text-white md:pt-32">
        <div className="container-shell relative z-10">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              {t.home.heroEyebrow}
            </p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl lg:text-7xl">{t.home.heroTitle}</h1>
            <p className="text-muted mt-7 max-w-2xl text-lg leading-8 md:text-xl">{t.home.heroSubtitle}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/about" className="btn-accent inline-flex items-center gap-2 rounded-full px-6 py-4 font-bold transition">
                {t.home.aboutCta}
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-white/45 px-6 py-4 font-bold text-white transition hover:bg-white hover:text-[#102f1d]"
              >
                {t.home.productsCta}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading eyebrow={t.home.profileEyebrow} title={t.home.profileTitle} text={t.home.profileText} />
          <div className="grid gap-3 sm:grid-cols-2">
            {t.home.quickDirections.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-[8px] bg-surface p-4 shadow-theme">
                <ChevronRight className="shrink-0 text-[var(--color-accent-strong)]" size={20} />
                <span className="text-primary font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-surface py-20">
        <div className="container-shell">
          <SectionHeading eyebrow={t.home.advantagesEyebrow} title={t.home.advantagesTitle} align="center" />
          <div className="mt-12 grid gap-5 md:grid-cols-5">
            {advantageKeys.map((item) => (
              <div key={item.key} className="rounded-[8px] border border-soft bg-surface-soft p-5 text-center">
                <item.icon className="mx-auto text-brand-readable" size={30} />
                <p className="text-primary mt-4 font-bold leading-6">{t.advantages[item.key]}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="container-shell">
          <SectionHeading eyebrow={t.home.directionsEyebrow} title={t.home.directionsTitle} text={t.home.directionsText} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {directions.map((direction) => (
              <DirectionCard
                key={direction.id}
                title={t.directions[direction.id].title}
                text={t.directions[direction.id].text}
                icon={direction.icon}
                visualClass={direction.visualClass}
                image={direction.image}
              />
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-surface py-20">
        <div className="container-shell">
          <ProductCalculator />
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="container-shell">
          <div className="game-promo grid gap-8 rounded-[8px] p-8 shadow-theme md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">{t.home.gameEyebrow}</p>
              <h2 className="text-primary mt-3 text-3xl font-extrabold md:text-4xl">{t.home.gameTitle}</h2>
              <p className="text-muted mt-4 max-w-3xl leading-8">{t.home.gameText}</p>
            </div>
            <Link to="/game" className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-bold transition">
              <Gamepad2 size={20} />
              {t.home.gameCta}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-surface py-20">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <div className="machine-field on-dark rounded-[8px] p-8 text-white md:p-10">
            <div className="relative z-10">
              <h2 className="text-3xl font-extrabold">{t.home.suppliersTitle}</h2>
              <p className="text-muted mt-4 max-w-xl leading-8">{t.home.suppliersText}</p>
              <Link to="/suppliers" className="btn-accent mt-8 inline-flex items-center gap-2 rounded-full px-6 py-4 font-bold transition">
                {t.home.suppliersCta}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="rounded-[8px] bg-surface-soft p-8 md:p-10">
            <h2 className="text-primary text-3xl font-extrabold">{t.home.careerTitle}</h2>
            <p className="text-muted mt-4 max-w-xl leading-8">{t.home.careerText}</p>
            <Link to="/careers" className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-4 font-bold transition">
              {t.home.careerCta}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
