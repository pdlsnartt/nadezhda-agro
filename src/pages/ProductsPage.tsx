import AnimatedSection from "../components/AnimatedSection";
import DirectionCard from "../components/DirectionCard";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageProvider";
import { directions } from "../data/company";

export default function ProductsPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="machine-field on-dark py-24 text-white md:py-32">
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[var(--color-accent)]">{t.products.pageEyebrow}</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{t.products.title}</h1>
          <p className="text-muted mt-6 max-w-2xl text-lg leading-8">{t.products.intro}</p>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="container-shell">
          <SectionHeading eyebrow={t.products.assortmentEyebrow} title={t.products.assortmentTitle} text={t.products.assortmentText} />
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
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {[t.products.quality, t.products.volume, t.products.logistics].map((item) => (
            <div key={item} className="rounded-[8px] bg-surface-soft p-7">
              <h2 className="text-primary text-2xl font-extrabold">{item}</h2>
              <p className="text-muted mt-4 leading-7">{t.products.note}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </>
  );
}
