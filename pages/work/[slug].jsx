import { useLayoutEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowTopRightOnSquareIcon,
  BookOpenIcon,
  EyeIcon,
} from '@heroicons/react/24/outline';
import SEO from '../../components/SEO';
import CaseStudyShell from '../../components/work/CaseStudyShell';
import AnimatedStatGrid from '../../components/work/AnimatedStatGrid';
import CreatorQuestionGrid from '../../components/work/CreatorQuestionGrid';
import UserTypeCards from '../../components/work/UserTypeCards';
import FeatureMapBoard from '../../components/work/FeatureMapBoard';
import ExperienceTabs from '../../components/work/ExperienceTabs';
import EngagementPills from '../../components/work/EngagementPills';
import LeadFlip from '../../components/work/LeadFlip';
import AiWorkflowMap from '../../components/work/AiWorkflowMap';
import WorkHero from '../../components/work/WorkHero';
import FrameStrip from '../../components/work/FrameStrip';
import CreatorThresholdPie from '../../components/blog/case-studies/CreatorThresholdPie';
import {
  PortfolioContactFooter,
  PortfolioTopBar,
} from '../../components/portfolio/PortfolioSiteChrome';
import { ABOUT_ORIGIN } from '../../config/site';
import { getPortfolio } from '../../data/portfolio';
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

function hasFrames(frames) {
  return Array.isArray(frames) && frames.length > 0;
}

function caseStudyToc(work) {
  return (work.toc || []).filter((item) => {
    if (item.id === 'before-after') return false;
    if (item.id === 'process') return hasFrames(work.processFrames);
    if (item.id === 'iterations') return hasFrames(work.iterationFrames);
    return true;
  });
}

function portfolioFromWork(work) {
  const slug = String(work?.portfolioBackHref || '')
    .split('/')
    .filter(Boolean)
    .pop();
  return slug ? getPortfolio(slug) : null;
}

function SectionHeading({ children }) {
  return (
    <h2 className="font-bricolage text-2xl font-semibold tracking-tight text-[#1A1814] sm:text-3xl">
      {children}
    </h2>
  );
}

function CaseSection({ id, children, wide = false, snap = false, flush = false }) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 px-5 sm:px-8 lg:pl-52 lg:pr-12 xl:pl-56 ${
        snap ? 'work-snap-section flex flex-col justify-center' : ''
      } ${flush ? 'py-0' : 'py-12 lg:py-16'}`}
    >
      <div className={`mx-auto w-full min-w-0 ${wide ? 'max-w-6xl' : 'max-w-5xl'}`}>{children}</div>
    </section>
  );
}

export default function WorkCaseStudyPage({ slug, post }) {
  const work = getWorkCaseStudy(slug);
  const portfolio = portfolioFromWork(work);
  const [mode, setMode] = useState('full');
  const [copied, setCopied] = useState(false);

  useLayoutEffect(() => {
    document.documentElement.classList.add('work-doc-snap');
    const root = document.querySelector('main.work-snap-root');
    if (root) root.scrollTop = 0;
    window.scrollTo(0, 0);
    return () => document.documentElement.classList.remove('work-doc-snap');
  }, [slug]);

  if (!work || !post) return null;

  const canonical = `${ABOUT_ORIGIN}/work/${work.slug}`;
  const liveLabel = work.liveLabel || 'Open on Kahana';
  const toc = caseStudyToc(work);
  const showHero = Boolean(work.heroImage || work.heroDemo);

  const copyEmail = async () => {
    if (!portfolio?.email) return;
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SEO
        title={work.seoTitle || post.seoTitle}
        description={work.seoDescription || post.metaDescription || post.excerpt}
        url={canonical}
      />
      <main className="work-snap-root min-h-screen bg-[#F7F3EA] pt-[4.75rem] text-[#3B2F1A]">
        <PortfolioTopBar
          portfolioBase={work.portfolioBackHref || '/portfolio/adam-kershner'}
          portfolio={portfolio}
          copied={copied}
          onCopyEmail={copyEmail}
        />
        <CaseStudyShell
          backHref={work.portfolioBackHref}
          backLabel="Portfolio"
          toc={toc}
          mode={mode}
          onModeChange={setMode}
          shareTitle={work.title}
          shareText={work.tagline}
        >
          <article>
            <CaseSection id="overview">
              <h1 className="font-bricolage text-3xl font-semibold tracking-tight text-[#1A1814] sm:text-4xl lg:text-[2.75rem]">
                {work.title}
              </h1>
              {work.tagline ? (
                <p className="mt-2 text-lg text-[#6B5C45] sm:text-xl">{work.tagline}</p>
              ) : null}
              {post.readingTime || work.slug ? (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {post.readingTime ? (
                    <span className="inline-flex rounded-full border border-[#E8DFC6] bg-white/80 px-2 py-1 text-xs text-[#6B5C45] sm:px-3 sm:py-1.5 sm:text-sm">
                      {post.readingTime} min read
                    </span>
                  ) : null}
                  <EngagementPills slug={work.slug} recordView />
                </div>
              ) : null}
              <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-stretch">
                <div className="min-w-0 flex-1">
                  {work.overviewLead ? (
                    <div className="space-y-4 text-base leading-relaxed text-[#1A1814] sm:text-lg">
                      {String(work.overviewLead).split(/\n\n+/).map((paragraph) => (
                        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                      ))}
                      {work.overviewQuestions?.length ? (
                        <ul className="list-disc space-y-1 pl-5">
                          {work.overviewQuestions.map((question) => (
                            <li key={question}>{question}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : null}
                  <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                    <div>
                      <dt className="text-sm font-semibold uppercase tracking-wide text-[#6B5C45] sm:text-base">Role</dt>
                      <dd className="mt-1 text-lg text-[#1A1814] sm:text-xl">{work.role}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold uppercase tracking-wide text-[#6B5C45] sm:text-base">{work.yearsLabel || 'Years'}</dt>
                      <dd className="mt-1 flex flex-wrap items-center gap-2 text-lg text-[#1A1814] sm:text-xl">
                        {work.years}
                        {work.inProgress ? (
                          <span className="rounded-full bg-[#EFE8D8] px-2.5 py-1 text-sm font-semibold text-[#8A6622]">
                            In progress
                          </span>
                        ) : null}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold uppercase tracking-wide text-[#6B5C45] sm:text-base">Scope</dt>
                      <dd className="mt-1 text-lg text-[#1A1814] sm:text-xl">{work.scope}</dd>
                    </div>
                  </dl>
                </div>
                <LeadFlip front={work.leadImages?.[0]} back={work.leadHover} />
              </div>
              {showHero ? (
                <div className="mt-6 overflow-hidden">
                  <WorkHero work={work} />
                </div>
              ) : null}
            </CaseSection>

            {mode === 'tldr' ? (
              <>
                <CaseSection id="tldr-impact">
                  <SectionHeading>Impact</SectionHeading>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1A1814]">
                    {work.tldr?.impact}
                  </p>
                  <div className="mt-5">
                    <AnimatedStatGrid stats={work.impactStats} />
                    <CreatorQuestionGrid questions={work.impactQuestions} title={work.impactQuestionsTitle} />
                  </div>
                </CaseSection>
                <CaseSection id="tldr-experiences">
                  <SectionHeading>Experiences</SectionHeading>
                  <ul className="mt-5 space-y-4">
                    {(work.experiences || []).map((item) => (
                      <li key={item.id}>
                        <p className="font-semibold text-[#1A1814]">{item.label}</p>
                        {item.blurb ? (
                          <p className="mt-1 max-w-2xl text-base leading-relaxed text-[#3B2F1A]">
                            {item.blurb}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </CaseSection>
                {work.beforeAfter ? (
                  <CaseSection id="tldr-before-after">
                    <SectionHeading>Before & After</SectionHeading>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B5C45]">
                          {work.beforeAfter.before?.label || 'Before'}
                        </p>
                        <p className="mt-2 text-lg font-semibold text-[#1A1814]">
                          {work.beforeAfter.before?.headline}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B5C45]">
                          {work.beforeAfter.after?.label || 'After'}
                        </p>
                        <p className="mt-2 text-lg font-semibold text-[#1A1814]">
                          {work.beforeAfter.after?.headline}
                        </p>
                      </div>
                    </div>
                  </CaseSection>
                ) : null}
                <CaseSection id="tldr-outcome">
                  <SectionHeading>Outcome</SectionHeading>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1A1814]">
                    {work.impactNote}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setMode('full')}
                      className="portfolio-cta inline-flex items-center gap-2 rounded-full bg-[#1A1814] px-4 py-2.5 text-sm font-semibold text-[#F7F3EA]"
                    >
                      <EyeIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      View visual story
                    </button>
                    {work.liveHref ? (
                      <a
                        href={work.liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-text-link inline-flex items-center gap-2 rounded-full border border-[#E4DFD4] px-4 py-2.5 text-sm font-semibold !text-[#1A1814]"
                      >
                        <ArrowTopRightOnSquareIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {liveLabel}
                      </a>
                    ) : null}
                  </div>
                </CaseSection>
              </>
            ) : (
              <>
                <CaseSection id="challenge">
                  <SectionHeading>Challenge</SectionHeading>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1A1814]">
                    {work.challenge}
                  </p>
                  {work.challengeChart === 'threshold' ? (
                    <div className="mt-6">
                      <CreatorThresholdPie />
                    </div>
                  ) : null}
                </CaseSection>

                <CaseSection id="impact">
                  <SectionHeading>Impact</SectionHeading>
                  <div className="mt-5">
                    <AnimatedStatGrid stats={work.impactStats} />
                    <CreatorQuestionGrid questions={work.impactQuestions} title={work.impactQuestionsTitle} />
                  </div>
                </CaseSection>

                <CaseSection id="users" snap>
                  <SectionHeading>Who I designed for</SectionHeading>
                  <div className="mt-5">
                    <UserTypeCards intro={work.usersIntro} types={work.userTypes} />
                  </div>
                </CaseSection>

                <CaseSection id="feature-map" wide>
                  <SectionHeading>Feature mapping</SectionHeading>
                  {work.chartNote ? (
                    <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-[#3B2F1A]">
                      {String(work.chartNote).split(/\n\n+/).map((paragraph) => (
                        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}
                  <div className="mt-5">
                    <FeatureMapBoard intro={work.featureMapIntro} columns={work.featureMap} />
                  </div>
                </CaseSection>

                {hasFrames(work.processFrames) ? (
                  <CaseSection id="process" wide>
                    <SectionHeading>Design process</SectionHeading>
                    {work.processIntro ? (
                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3B2F1A]">
                        {work.processIntro}
                      </p>
                    ) : null}
                    <div className="mt-5">
                      <FrameStrip frames={work.processFrames} />
                    </div>
                  </CaseSection>
                ) : null}

                {hasFrames(work.iterationFrames) ? (
                  <CaseSection id="iterations" wide>
                    <SectionHeading>Design iterations</SectionHeading>
                    {work.iterationsIntro ? (
                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3B2F1A]">
                        {work.iterationsIntro}
                      </p>
                    ) : null}
                    <div className="mt-5">
                      <FrameStrip frames={work.iterationFrames} />
                    </div>
                  </CaseSection>
                ) : null}

                {work.experiences?.length ? (
                  <CaseSection id="experiences" wide>
                    <SectionHeading>Key experiences</SectionHeading>
                    <div className="mt-5">
                      <ExperienceTabs experiences={work.experiences} />
                    </div>
                  </CaseSection>
                ) : null}

                <CaseSection id="ai-workflow">
                  <SectionHeading>Technical workflow using AI</SectionHeading>
                  <div className="mt-5">
                    <AiWorkflowMap
                      intro={work.aiWorkflow?.intro}
                      nodes={work.aiWorkflow?.nodes}
                      edges={work.aiWorkflow?.edges}
                    />
                  </div>
                </CaseSection>

                <CaseSection id="deep-read">
                  <SectionHeading>Deep read</SectionHeading>
                  <p className="mt-3 max-w-2xl text-base text-[#6B5C45]">
                    The full written case study (research citations, process notes, and results framing) lives on the newsroom.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="portfolio-cta inline-flex items-center gap-2 rounded-full bg-[#1A1814] px-4 py-2.5 text-sm font-semibold"
                    >
                      <BookOpenIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Read the essay
                    </Link>
                    {work.related?.href ? (
                      <Link
                        href={work.related.href}
                        className="portfolio-text-link inline-flex items-center gap-2 rounded-full border border-[#E4DFD4] px-4 py-2.5 text-sm font-semibold !text-[#1A1814]"
                      >
                        <BookOpenIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {work.related.label || 'Related study'}
                      </Link>
                    ) : null}
                    {work.liveHref ? (
                      <a
                        href={work.liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-text-link inline-flex items-center gap-2 rounded-full border border-[#E4DFD4] px-4 py-2.5 text-sm font-semibold !text-[#1A1814]"
                      >
                        <ArrowTopRightOnSquareIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {liveLabel}
                      </a>
                    ) : null}
                  </div>
                </CaseSection>
              </>
            )}

            <section
              id="contact"
              className="scroll-mt-28 px-5 py-16 sm:px-8 lg:py-20 lg:pl-52 lg:pr-12 xl:pl-56"
              aria-labelledby="contact-heading"
            >
              <PortfolioContactFooter
                portfolio={portfolio}
                copied={copied}
                onCopyEmail={copyEmail}
              />
            </section>
          </article>
        </CaseStudyShell>
      </main>
    </>
  );
}
