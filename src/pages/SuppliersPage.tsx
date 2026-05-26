import { ArrowRight } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageProvider";
import { pagePhotos, supplierPrincipleKeys, supplierStepKeys } from "../data/company";

export default function SuppliersPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="grain-field on-dark py-24 text-white md:py-32">
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[var(--color-accent)]">{t.suppliers.pageEyebrow}</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{t.suppliers.title}</h1>
          <p className="text-muted mt-6 max-w-2xl text-lg leading-8">{t.suppliers.intro}</p>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow={t.suppliers.principlesEyebrow} title={t.suppliers.principlesTitle} text={t.suppliers.principlesText} />
            <div className="photo-panel mt-8 min-h-72">
              <img src={pagePhotos.suppliers} alt={t.suppliers.title} loading="lazy" />
            </div>
          </div>
          <div className="grid gap-4">
            {supplierPrincipleKeys.map((key) => (
              <div key={key} className="flex gap-4 rounded-[8px] bg-surface p-5 shadow-theme">
                <ArrowRight className="mt-1 shrink-0 text-[var(--color-accent-strong)]" size={20} />
                <p className="font-semibold leading-7 text-primary">{t.suppliers.principles[key]}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-surface py-20">
        <div className="container-shell">
          <SectionHeading eyebrow={t.suppliers.processEyebrow} title={t.suppliers.processTitle} align="center" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {supplierStepKeys.map((step) => (
              <div key={step.key} className="rounded-[8px] border border-soft bg-surface-soft p-7">
                <step.icon className="text-brand-readable" size={34} />
                <h2 className="mt-5 text-2xl font-extrabold text-primary">{t.suppliers.steps[step.key].title}</h2>
                <p className="text-muted mt-4 leading-7">{t.suppliers.steps[step.key].text}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="container-shell rounded-[8px] bg-surface p-8 shadow-theme md:p-10">
          <SectionHeading title={t.suppliers.contactTitle} text={t.suppliers.contactText} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[t.company.contactEmail, t.company.contactAddress, t.company.ogrn, `${t.company.inn} · ${t.company.kpp}`].map((item) => (
              <div key={item} className="rounded-[8px] bg-surface-soft p-5 font-semibold text-primary">
                {item}
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
