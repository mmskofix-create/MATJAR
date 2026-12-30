import { SeoHead } from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead title={`${t.sections.about.title} | MATJAR`} description={t.sections.about.description} />

      <section className="bg-[#0B392D] text-[#F7F3E9] islamic-lattice-dark py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="font-arabic text-2xl text-[#C5A45D] mb-2" lang="ar">{t.sections.about.subtitle}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">{t.sections.about.title}</h1>
          <p className="text-base text-[#F7F3E9]/82 max-w-2xl leading-relaxed">{t.sections.about.description}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <section className="bg-white rounded-xl p-8 sm:p-10 shadow-[0_1px_12px_rgba(11,57,45,0.04)]">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B392D] mb-4">{t.about.missionTitle}</h2>
          <p className="text-base text-[#242820] leading-relaxed">{t.about.missionBody}</p>
        </section>

        <section>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B392D] mb-6">{t.about.pillarsTitle}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.about.pillars.map((p, idx) => (
              <div key={p.title} className="bg-white rounded-xl p-6 shadow-[0_1px_10px_rgba(11,57,45,0.04)]">
                <p className="text-xs text-[#A0823E] tabular-nums mb-2">0{idx + 1}.</p>
                <h3 className="text-base font-semibold text-[#0B392D] mb-2">{p.title}</h3>
                <p className="text-sm text-[#5A6054] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#FCFBF7] border border-[#0B392D]/12 rounded-xl p-8 sm:p-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B392D] mb-5">{t.about.policyTitle}</h2>
          <ul className="space-y-3 text-sm sm:text-base text-[#242820] list-disc ps-5 leading-relaxed">
            {t.about.policyPoints.map((pt, i) => <li key={i}>{pt}</li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
