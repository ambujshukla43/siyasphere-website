import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/sections/CTASection";
import CaseSteps from "@/components/sections/CaseSteps";
import CompareBars, { FunnelBars } from "@/components/sections/CompareBars";
import OfferingGraphic from "@/components/sections/OfferingGraphic";
import MotionProvider from "@/components/ui/MotionProvider";
import { caseVisuals } from "@/lib/caseVisuals";
import {
  caseStudies,
  getCategoryColors,
  getCaseStudy,
  getRelatedCaseStudies,
} from "@/lib/caseStudies";
import { solutions } from "@/lib/solutions";

const baseUrl = "https://www.siyasphere.in";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const cs = getCaseStudy(params.slug);
  if (!cs) return {};

  const path = `/case-studies/${cs.slug}`;
  return {
    title: `${cs.metaTitle} | SiyaSphere`,
    description: cs.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: cs.metaTitle,
      description: cs.metaDescription,
      url: `${baseUrl}${path}`,
      type: "article",
      images: ["/opengraph-image"],
    },
  };
}

export default function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy(params.slug);
  if (!cs) notFound();

  const { color, text } = getCategoryColors(cs.category);
  const visual = caseVisuals[cs.slug];
  const related = getRelatedCaseStudies(cs);
  const relatedSolutions = solutions.filter((s) => s.caseStudySlugs.includes(cs.slug));
  const url = `${baseUrl}/case-studies/${cs.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cs.title,
    description: cs.metaDescription,
    url,
    mainEntityOfPage: url,
    image: `${baseUrl}/opengraph-image`,
    articleSection: "Case Studies",
    about: cs.category,
    keywords: cs.tools.join(", "),
    author: { "@type": "Organization", name: "SiyaSphere", url: baseUrl },
    publisher: {
      "@type": "Organization",
      name: "SiyaSphere",
      logo: { "@type": "ImageObject", url: `${baseUrl}/logo.png` },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: `${baseUrl}/case-studies` },
      { "@type": "ListItem", position: 3, name: cs.cardTitle, item: url },
    ],
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article style={{ background: "#080D1A" }}>
        {/* Header */}
        <header className="pt-12 pb-12 lg:pt-16 border-b" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="container-custom">
            <nav aria-label="breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
                <li>
                  <Link href="/" className="hover:text-gray-300">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/case-studies" className="hover:text-gray-300">Case Studies</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-gray-400 truncate max-w-[16rem]">{cs.cardTitle}</li>
              </ol>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="mb-4 text-gray-400">
                  <span className="font-semibold" style={{ color: text }}>{cs.category}</span> for {cs.client}
                </p>
                <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold text-white leading-tight mb-6">{cs.title}</h1>
                <p className="text-lg text-gray-300 leading-relaxed">{cs.summary}</p>
              </div>
              <div
                className="group rounded-2xl border p-6 sm:p-10 lg:col-span-5"
                style={{ background: "#0D1427", borderColor: "rgba(255,255,255,0.07)", "--accent": color } as CSSProperties}
              >
                <OfferingGraphic name={visual?.graphic ?? "integrate"} className="sm:h-[200px]" />
              </div>
            </div>

            {/* Highlights */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
              {cs.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-xl border p-5"
                  style={{ background: `${color}0C`, borderColor: `${color}25` }}
                >
                  <dt className="sr-only">{h.label}</dt>
                  <dd className="text-3xl font-bold leading-none tracking-tight mb-2" style={{ color: text }}>
                    {h.value}
                  </dd>
                  <dd className="text-sm text-gray-400 leading-snug">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        {/* Body */}
        <div className="container-custom py-14">
          <div className="grid lg:grid-cols-[1fr_20rem] gap-12 lg:gap-16">
            <div className="space-y-14 min-w-0 max-w-3xl">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">The challenge</h2>
                <ul className="space-y-3">
                  {cs.challenge.map((c) => (
                    <li key={c} className="flex gap-3 text-gray-300 leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
                      {c}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-6">What we built</h2>
                <CaseSteps steps={cs.approach} color={color} textColor={text} />
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-6">Results</h2>
                {visual && (visual.comparisons || visual.funnel) && (
                  <div className="mb-8 rounded-2xl border p-6 sm:p-8" style={{ background: "#0D1427", borderColor: "rgba(255,255,255,0.07)" }}>
                    {visual.comparisons && <CompareBars comparisons={visual.comparisons} accent={color} />}
                    {visual.funnel && <FunnelBars funnel={visual.funnel} accent={color} />}
                    {visual.comparisons && (
                      <p className="mt-6 text-sm text-gray-400">
                        Grey is before, color is after.{visual.indexed && " Shown relative to a starting value of 100."}
                      </p>
                    )}
                  </div>
                )}
                <ul className="space-y-3">
                  {cs.results.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-gray-200">
                      <span className="mt-0.5 flex-shrink-0" style={{ color: text }} aria-hidden="true">✓</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </section>

              {cs.lessons && cs.lessons.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">What didn&apos;t work at first</h2>
                  <ul className="space-y-3">
                    {cs.lessons.map((l) => (
                      <li key={l} className="flex gap-3 text-gray-300 leading-relaxed">
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full flex-shrink-0 bg-gray-500" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section
                className="rounded-2xl border p-6 sm:p-8"
                style={{ borderColor: `${color}60`, background: `${color}0C` }}
              >
                <h2 className="text-xl font-bold mb-3" style={{ color: text }}>
                  Key takeaway
                </h2>
                <p className="text-lg text-gray-200 leading-relaxed">{cs.takeaway}</p>
              </section>
            </div>

            {/* At a glance */}
            <aside className="lg:sticky lg:top-24 h-fit rounded-2xl border p-6" style={{ background: "#0D1427", borderColor: "rgba(255,255,255,0.07)" }}>
              <h2 className="text-xl font-bold text-white mb-5">At a glance</h2>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-gray-400">Client</dt>
                  <dd className="text-gray-200">{cs.client}</dd>
                </div>
                <div>
                  <dt className="text-gray-400">Team</dt>
                  <dd className="text-gray-200">{cs.clientType}</dd>
                </div>
                <div>
                  <dt className="text-gray-400">Focus</dt>
                  <dd className="text-gray-200">{cs.category}</dd>
                </div>
                {cs.timeline && (
                  <div>
                    <dt className="text-gray-400">Timeline</dt>
                    <dd className="text-gray-200">{cs.timeline}</dd>
                  </div>
                )}
                {relatedSolutions.length > 0 && (
                  <div>
                    <dt className="text-gray-400">Related solutions</dt>
                    {relatedSolutions.map((s) => (
                      <dd key={s.slug}>
                        <Link href={`/solutions/${s.slug}`} className="inline-block py-1 text-[#7FC6C4] hover:opacity-80">
                          {s.navLabel}
                        </Link>
                      </dd>
                    ))}
                  </div>
                )}
                <div>
                  <dt className="text-gray-400 mb-2">Stack</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {cs.tools.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-1 rounded-md border font-medium"
                        style={{ color: text, borderColor: `${color}30`, background: `${color}0A` }}
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>

        {/* Related */}
        <section className="border-t py-14" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-white mb-6">Related case studies</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((r) => {
                const rColors = getCategoryColors(r.category);
                return (
                  <Link
                    key={r.slug}
                    href={`/case-studies/${r.slug}`}
                    className="group rounded-xl border p-5 transition-colors hover:border-white/20"
                    style={{ background: "#0D1427", borderColor: "rgba(255,255,255,0.07)", "--accent": rColors.color } as CSSProperties}
                  >
                    <OfferingGraphic name={caseVisuals[r.slug]?.graphic ?? "integrate"} className="mb-5" />
                    <div className="text-2xl font-bold tracking-tight mb-1" style={{ color: rColors.text }}>
                      {r.keyMetric}
                    </div>
                    <div className="text-sm text-gray-400 mb-3">{r.keyMetricLabel}</div>
                    <div className="font-semibold text-gray-200 group-hover:text-white leading-snug">{r.cardTitle}</div>
                  </Link>
                );
              })}
            </div>
            <Link href="/case-studies" className="inline-block mt-8 text-sm font-semibold text-[#7FC6C4] hover:opacity-80">
              ← All case studies
            </Link>
          </div>
        </section>
      </article>

      <CTASection />
    </MotionProvider>
  );
}
