import HarvestGame from "../components/HarvestGame";
import AnimatedSection from "../components/AnimatedSection";
import { useLanguage } from "../context/LanguageProvider";

export default function GamePage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="game-page-hero on-dark py-20 text-white md:py-28">
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[var(--color-accent)]">{t.game.pageEyebrow}</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{t.game.pageTitle}</h1>
          <p className="text-muted mt-6 max-w-3xl text-lg leading-8">{t.game.pageIntro}</p>
        </div>
      </section>

      <AnimatedSection className="game-page-field py-16 md:py-20">
        <div className="container-shell">
          <HarvestGame />
        </div>
      </AnimatedSection>
    </>
  );
}
