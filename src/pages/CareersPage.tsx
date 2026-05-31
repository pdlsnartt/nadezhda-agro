import { BadgeDollarSign, BriefcaseBusiness, CheckCircle2, Mail } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../context/LanguageProvider";
import { careerBenefitKeys, pagePhotos, vacancies } from "../data/company";

export default function CareersPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="hero-field on-dark py-24 text-white md:py-32">
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[var(--color-accent)]">{t.careers.pageEyebrow}</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{t.careers.title}</h1>
          <p className="text-muted mt-6 max-w-2xl text-lg leading-8">{t.careers.intro}</p>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <SectionHeading eyebrow={t.careers.openingsEyebrow} title={t.careers.openingsTitle} text={t.careers.openingsText} />
            <div className="photo-panel min-h-72">
              <img src={pagePhotos.careers} alt={t.careers.title} loading="lazy" />
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {vacancies.map(({ id }) => {
              const vacancy = t.careers.vacancies[id];

              return (
              <article key={id} className="rounded-[8px] bg-surface p-7 shadow-theme">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--color-accent-strong)]">
                  {vacancy.department}
                </p>
                <h2 className="text-primary mt-3 text-2xl font-extrabold">{vacancy.title}</h2>
                <p className="text-muted mt-4 leading-7">{vacancy.text}</p>

                <div className="mt-6 grid gap-4 border-y border-soft py-5 sm:grid-cols-2">
                  <div className="flex gap-3">
                    <BadgeDollarSign className="shrink-0 text-brand-readable" size={22} />
                    <div>
                      <p className="text-muted text-sm">{t.careers.salary}</p>
                      <p className="text-primary mt-1 font-extrabold">{vacancy.salaryRange}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <BriefcaseBusiness className="shrink-0 text-brand-readable" size={22} />
                    <div>
                      <p className="text-muted text-sm">{t.careers.experience}</p>
                      <p className="text-primary mt-1 font-extrabold">{vacancy.experience}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-primary font-extrabold">{t.careers.skills}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {vacancy.skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-[var(--color-brand-soft)] px-3 py-2 text-sm font-semibold text-brand-readable">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {[
                  [t.careers.responsibilities, vacancy.responsibilities],
                  [t.careers.requirements, vacancy.requirements],
                  [t.careers.conditions, vacancy.conditions],
                ].map(([title, items]) => (
                  <div key={title as string} className="mt-5">
                    <h3 className="text-primary font-extrabold">{title}</h3>
                    <ul className="text-muted mt-3 grid gap-2 text-sm leading-6">
                      {(items as readonly string[]).map((item) => (
                        <li key={item} className="flex gap-2">
                          <CheckCircle2 className="mt-1 shrink-0 text-brand-readable" size={15} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <a href={`mailto:${t.common.contactEmail}`} className="btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold transition">
                  <Mail size={18} />
                  {t.careers.apply}
                </a>
              </article>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-surface py-20">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {careerBenefitKeys.map((benefit) => (
            <div key={benefit.key} className="rounded-[8px] bg-surface-soft p-7 text-center">
              <benefit.icon className="mx-auto text-brand-readable" size={34} />
              <h2 className="mt-5 text-xl font-extrabold text-primary">{t.careers.benefits[benefit.key]}</h2>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </>
  );
}
