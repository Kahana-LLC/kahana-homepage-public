import { useState } from 'react';
import Link from 'next/link';
import SEO from '../../components/SEO';
import CaseStudyShell from '../../components/work/CaseStudyShell';
import AnimatedStatGrid from '../../components/work/AnimatedStatGrid';
import UserTypeCards from '../../components/work/UserTypeCards';
import FeatureMapBoard from '../../components/work/FeatureMapBoard';
import ExperienceTabs from '../../components/work/ExperienceTabs';
import AiWorkflowMap from '../../components/work/AiWorkflowMap';
import WorkHero from '../../components/work/WorkHero';
import BeforeAfterCompare from '../../components/work/BeforeAfterCompare';
import { ABOUT_ORIGIN } from '../../config/site';
import { getWorkCaseStudy, listWorkSlugs } from '../../data/work';

export async function getStaticPaths() {
  return {
    paths: listWorkSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const work = getWorkCaseStudy(params.slug);
  if (!work) {
    return { notFound: true };
  }

  let post = null;
  try {
    post = require(`../../data/blog/${work.blogSlug}.json`);
  } catch {
    return { notFound: true };
  }

  return {
    props: {
      slug: work.slug,
      post: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt || '',
        readingTime: post.readingTime || null,
        metaDescription: post.metaDescription || '',
        seoTitle: post.seoTitle || post.title,
      },
    },
  };
}

function SectionHeading({ children }) {
  return (
    <h2 className="font-bricolage text-2xl font-semibold tracking-tight text-[#3B2F1A] sm:text-3xl">
      {children}
    </h2>
  );
}

export default function WorkCaseStudyPage({ slug, post }) {
  const work = getWorkCaseStudy(slug);
  const [mode, setMode] = useState('full');
  const [experienceId, setExperienceId] = useState(work?.experiences?.[0]?.id || '');

  if (!work || !post) return null;

  const canonical = `${ABOUT_ORIGIN}/work/${work.slug}`;
  const liveLabel = work.liveLabel || 'Open on Kahana';
  const jumpToExperience = (id) => {
    setExperienceId(id);
    const el = document.getElementById('experiences');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SEO
        title={work.seoTitle || post.seoTitle}
        description={work.seoDescription || post.metaDescription || post.excerpt}
        url={canonical}
      />
      <CaseStudyShell
        backHref={work.portfolioBackHref}
        backLabel="Portfolio"
        toc={work.toc}
        mode={mode}
        onModeChange={setMode}
      >
        <article>
          <header id="overview" className="scroll-mt-8">
            <h1 className="font-bricolage text-3xl font-semibold tracking-tight text-[#3B2F1A] sm:text-4xl lg:text-[2.75rem]">
              {work.title}
            </h1>
            {work.tagline ? (
              <p className="mt-2 text-lg text-[#6B5C45] sm:text-xl">{work.tagline}</p>
            ) : null}
            {work.overviewLead ? (
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#3B2F1A] sm:text-lg">
                {work.overviewLead}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
              <dl className="flex flex-wrap gap-x-8 gap-y-3">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
                    Role
                  </dt>
                  <dd className="mt-1 text-sm text-[#3B2F1A]">{work.role}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
                    Years
                  </dt>
                  <dd className="mt-1 text-sm text-[#3B2F1A]">{work.years}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
                    Scope
                  </dt>
                  <dd className="mt-1 text-sm text-[#3B2F1A]">{work.scope}</dd>
                </div>
              </dl>
              {post.readingTime ? (
                <span className="inline-flex rounded-full border border-[#E8DFC6] bg-white px-3 py-1.5 text-sm text-[#6B5C45]">
                  {post.readingTime} min essay
                </span>
              ) : null}
            </div>
          </header>

          {mode === 'tldr' ? (
            <section className="mt-10 space-y-8" aria-label="TL;DR">
              <div className="rounded-3xl border border-[#E8DFC6] bg-white/80 p-6 sm:p-8">
                <h2 className="font-bricolage text-xl font-semibold text-[#3B2F1A]">
                  Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#3B2F1A]">
                  {work.tldr.challenge}
                </p>
              </div>
              <div className="rounded-3xl border border-[#E8DFC6] bg-white/80 p-6 sm:p-8">
                <h2 className="font-bricolage text-xl font-semibold text-[#3B2F1A]">
                  Impact
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#3B2F1A]">
                  {work.tldr.impact}
                </p>
                {work.tldr.bullets?.length ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-[#3B2F1A]">
                    {work.tldr.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 48)}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setMode('full')}
                  className="inline-flex rounded-full bg-[#3B2F1A] px-4 py-2.5 text-sm font-semibold text-[#F7F3EA] transition hover:bg-[#5A4630]"
                >
                  View visual story
                </button>
                {work.liveHref ? (
                  <a
                    href={work.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-[#E8DFC6] bg-white px-4 py-2.5 text-sm font-semibold text-[#3B2F1A] transition hover:border-[#8A6622]"
                  >
                    {liveLabel}
                  </a>
                ) : null}
              </div>
            </section>
          ) : (
            <div className="mt-10 space-y-16">
              <WorkHero work={work} />

              {work.experiences?.length ? (
                <div className="flex flex-wrap gap-2">
                  {work.experiences.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToExperience(item.id)}
                      className="rounded-full border border-[#E8DFC6] bg-white px-3 py-1.5 text-sm font-medium text-[#3B2F1A] transition hover:border-[#8A6622]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              ) : null}

              <section id="challenge" className="scroll-mt-8 border-t border-[#E8DFC6] pt-10">
                <SectionHeading>Challenge</SectionHeading>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#3B2F1A]">
                  {work.challenge}
                </p>
              </section>

              {work.beforeAfter ? (
                <section id="before-after" className="scroll-mt-8 border-t border-[#E8DFC6] pt-10">
                  <SectionHeading>Before / After</SectionHeading>
                  <div className="mt-5">
                    <BeforeAfterCompare
                      title={work.beforeAfter.title}
                      before={work.beforeAfter.before}
                      after={work.beforeAfter.after}
                      craftNote={work.beforeAfter.craftNote}
                    />
                  </div>
                </section>
              ) : null}

              <section id="impact" className="scroll-mt-8 border-t border-[#E8DFC6] pt-10">
                <SectionHeading>Impact</SectionHeading>
                <div className="mt-5">
                  <AnimatedStatGrid stats={work.impactStats} note={work.impactNote} />
                  {work.measuringNext?.length ? (
                    <div className="mt-8">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#8A6622]">
                        Measuring next
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {work.measuringNext.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-dashed border-[#C4B496] bg-white/70 px-3 py-1.5 text-sm text-[#3B2F1A]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </section>

              <section id="users" className="scroll-mt-8 border-t border-[#E8DFC6] pt-10">
                <SectionHeading>Who I designed for</SectionHeading>
                <div className="mt-5">
                  <UserTypeCards intro={work.usersIntro} types={work.userTypes} />
                </div>
              </section>

              <section id="feature-map" className="scroll-mt-8 border-t border-[#E8DFC6] pt-10">
                <SectionHeading>Feature mapping</SectionHeading>
                <div className="mt-5">
                  <FeatureMapBoard intro={work.featureMapIntro} columns={work.featureMap} />
                </div>
              </section>

              {work.experiences?.length ? (
                <section id="experiences" className="scroll-mt-8 border-t border-[#E8DFC6] pt-10">
                  <SectionHeading>Key experiences</SectionHeading>
                  <div className="mt-5">
                    <ExperienceTabs
                      experiences={work.experiences}
                      activeId={experienceId}
                      onChange={setExperienceId}
                    />
                  </div>
                </section>
              ) : null}

              <section id="ai-workflow" className="scroll-mt-8 border-t border-[#E8DFC6] pt-10">
                <SectionHeading>Technical workflow using AI</SectionHeading>
                <div className="mt-5">
                  <AiWorkflowMap
                    intro={work.aiWorkflow?.intro}
                    nodes={work.aiWorkflow?.nodes}
                    edges={work.aiWorkflow?.edges}
                  />
                </div>
              </section>

              <section id="deep-read" className="scroll-mt-8 border-t border-[#E8DFC6] pt-10">
                <div className="rounded-3xl border border-[#E8DFC6] bg-white px-6 py-8 sm:px-8">
                  <SectionHeading>Deep read</SectionHeading>
                  <p className="mt-3 max-w-2xl text-base text-[#6B5C45]">
                    The full written case study (research citations, process notes, and results framing) lives on the newsroom.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex rounded-full bg-[#3B2F1A] px-4 py-2.5 text-sm font-semibold text-[#F7F3EA] transition hover:bg-[#5A4630]"
                    >
                      Read the essay
                    </Link>
                    {work.liveHref ? (
                      <a
                        href={work.liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-full border border-[#E8DFC6] px-4 py-2.5 text-sm font-semibold text-[#3B2F1A] transition hover:border-[#8A6622]"
                      >
                        {liveLabel}
                      </a>
                    ) : null}
                  </div>
                </div>
              </section>
            </div>
          )}
        </article>
      </CaseStudyShell>
    </>
  );
}
