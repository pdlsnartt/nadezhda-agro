import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageProvider";
import { activityCodes, activityCodesEn, companyFacts, pagePhotos } from "../data/company";

export default function AboutPage() {
  const { language, t } = useLanguage();
  const localizedCodes = language === "ru" ? activityCodes : activityCodesEn;
  const metrics = [
    { value: companyFacts.registeredYear, label: t.about.metricLabels.registered },
    { value: t.company.revenue2024, label: t.about.metricLabels.revenue },
    { value: t.company.profit2024, label: t.about.metricLabels.profit },
    { value: t.company.equityShare, label: t.about.metricLabels.equity },
  ];

  return (
    <>
      <section className="grain-field on-dark py-24 text-white md:py-32">
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[var(--color-accent)]">{t.about.pageEyebrow}</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{t.about.title}</h1>
          <p className="text-muted mt-6 max-w-2xl text-lg leading-8">{t.about.intro}</p>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="container-shell grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="photo-panel min-h-[28rem]">
            <img src={pagePhotos.aboutScale} alt={t.about.title} loading="lazy" />
            <div className="absolute bottom-0 left-0 z-10 max-w-xl p-6 text-white md:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {t.about.metricsEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold">{t.about.metricsTitle}</h2>
            </div>
          </div>
          <div className="grid gap-6">
            <div className="photo-panel min-h-56">
              <img src={pagePhotos.aboutMachinery} alt={t.directions.sugarBeet.title} loading="lazy" />
            </div>
            <div className="photo-panel min-h-56">
              <img src={pagePhotos.aboutDairy} alt={t.directions.milk.title} loading="lazy" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading eyebrow={t.about.infoEyebrow} title={t.about.infoTitle} text={t.about.infoText} />
          <div className="grid gap-4">
            {[
              [t.about.labels.mainActivity, t.company.mainActivity],
              [t.about.labels.grn, t.company.grn],
              [t.about.labels.address, t.company.address],
              [t.about.labels.director, `${t.company.director}, ${t.company.directorRole}`],
              [t.about.labels.innKpp, `${t.company.inn} · ${t.company.kpp}`],
              [t.about.labels.registrar, t.company.registrar],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[8px] bg-surface p-5 shadow-theme">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-readable">{label}</p>
                <p className="text-primary mt-2 text-lg font-bold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-surface py-20">
        <div className="container-shell">
          <SectionHeading eyebrow={t.about.metricsEyebrow} title={t.about.metricsTitle} align="center" />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-[8px] border border-soft bg-surface-soft p-6">
                <p className="text-primary text-3xl font-extrabold">{metric.value}</p>
                <p className="text-muted mt-3 text-sm font-semibold uppercase tracking-[0.14em]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow={t.about.activitiesEyebrow} title={t.about.activitiesTitle} text={t.about.activitiesText} />
          <div className="grid gap-3">
            {localizedCodes.map((code) => (
              <div key={code} className="rounded-[8px] bg-surface p-4 font-semibold text-primary shadow-theme">
                {code}
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
