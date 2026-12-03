import type { Metadata } from "next";
import { siteConfig, links, WA_DEFAULT } from "@/lib/site";
import { steps } from "@/lib/content/steps";
import { faq } from "@/lib/content/faq";
import { getFeaturedCars } from "@/lib/cars-store";
import { faqJsonLd, howToJsonLd, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/ui/Icons";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StockPanel } from "@/components/StockPanel";
import { CarCard } from "@/components/CarCard";
import { Faq } from "@/components/Faq";
import { CtaSection } from "@/components/CtaSection";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
};

// Блок «Что мы привозим чаще всего» меняется из админки (revalidatePath("/")),
// этот интервал — страховка на случай изменений в хранилище напрямую.
export const revalidate = 3600;

const brands = ["Mercedes-Benz", "BMW", "Porsche", "Land Rover", "Audi", "Lexus"];

export default async function HomePage() {
  const featured = await getFeaturedCars();
  return (
    <>
      <JsonLd data={[serviceJsonLd(), howToJsonLd(steps), faqJsonLd(faq.slice(0, 6))]} />

      {/* HERO */}
      <section className="bg-navy-900 text-white">
        <div className="container-x grid items-center gap-12 pt-14 pb-20 lg:grid-cols-[1.05fr_1fr] lg:pt-20 lg:pb-28">
          <div className="animate-fade-up min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-400">
              Новые автомобили в наличии · Бишкек
            </p>
            <h1 className="font-display mt-6 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Подбор автомобилей из Кыргызстана без посредников
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
              Найдём нужный автомобиль среди предложений дилеров и импортёров, проверим его перед покупкой,
              договоримся о лучшей цене и оформим документы. Передача в Бишкеке или доставка по ЕАЭС.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/kak-eto-rabotaet" size="lg">
                Как это работает
                <Icon.ArrowRight className="size-5" />
              </ButtonLink>
              <ButtonAnchor
                href={links.whatsapp(WA_DEFAULT)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline-light"
                size="lg"
              >
                <Icon.WhatsApp className="size-5" />
                Подобрать авто
              </ButtonAnchor>
            </div>

            <ul className="mt-10 grid gap-3 text-[15px] text-white/80 sm:grid-cols-2">
              {[
                "Только новые автомобили, 0 км",
                "Сравниваем цены по всему рынку",
                "Ключи — от 7 до 10 дней",
                "Личный менеджер и видеоотчёты",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="flex size-5 items-center justify-center rounded-full bg-accent-500/20 text-accent-400">
                    <Icon.Check className="size-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up delay-150 min-w-0">
            <StockPanel />
          </div>
        </div>

        {/* brands + stats */}
        <div className="relative border-t border-white/10">
          <div className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-6 text-sm font-semibold tracking-[0.14em] text-white/45 uppercase">
            {brands.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
          <div className="container-x grid grid-cols-2 divide-white/10 border-t border-white/10 py-8 lg:grid-cols-4 lg:divide-x">
            {siteConfig.stats.map((s) => (
              <div key={s.label} className="px-2 py-3 text-center lg:px-6">
                <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-sm text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARS */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Автомобили"
              title="Что мы привозим чаще всего"
              description="Ориентировочные цены на новые автомобили в Бишкеке. Точная стоимость — по конкретному автомобилю."
            />
            <ButtonLink href="/avtomobili" variant="ghost" className="shrink-0 border border-line bg-white">
              Все модели
              <Icon.ArrowRight className="size-4" />
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <CarCard key={c.slug} car={c} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Как это работает"
              title="Шесть этапов до передачи ключей"
              description="Мы берём на себя поиск, проверку, торг и оформление. Вы участвуете только в выборе."
            />
            <ButtonLink href="/kak-eto-rabotaet" variant="ghost" className="shrink-0 border border-line bg-white">
              Подробнее
              <Icon.ArrowRight className="size-4" />
            </ButtonLink>
          </div>

          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-navy-900/10">{String(i + 1).padStart(2, "0")}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy-900">
                    <Icon.Clock className="size-3.5" />
                    {s.duration}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-xl font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.short}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Частые вопросы"
              description="Не нашли ответ — напишите, ответим лично."
            />
            {siteConfig.features.faq && (
              <ButtonLink href="/faq" variant="secondary" className="mt-8">
                Все вопросы
                <Icon.ArrowRight className="size-4" />
              </ButtonLink>
            )}
          </div>
          <Faq items={faq.slice(0, 6)} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
