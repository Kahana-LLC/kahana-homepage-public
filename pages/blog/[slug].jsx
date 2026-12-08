import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { getRandomPhoto, getOptimizedPhotoUrl, getPlaceholderImageUrl } from '../../utils/pexels';
import { suggestNatureImageQuery, normalizeBlogCategories } from '../../utils/blog-helpers';
import { blogIndex } from '../../data/blog-index';
import Breadcrumbs from '../../components/Breadcrumbs';
import BlogBrowserComparison from '../../components/BlogBrowserComparison';
import YtcReviewerCallout from '../../components/blog/YtcReviewerCallout';
import CreatorAnalyticsDemo from '../../components/blog/case-studies/CreatorAnalyticsDemo';
import CreatorPlatformDemo from '../../components/blog/case-studies/CreatorPlatformDemo';
import MonetizationSecurityDemo from '../../components/blog/case-studies/MonetizationSecurityDemo';
import CaseStudyToc from '../../components/blog/case-studies/CaseStudyToc';
import AffiliateStudioDemo from '../../components/blog/case-studies/AffiliateStudioDemo';
import AffiliateProgramDemo from '../../components/blog/case-studies/AffiliateProgramDemo';
import HubSeatsDemo from '../../components/blog/case-studies/HubSeatsDemo';
import ForYouDemo from '../../components/blog/case-studies/ForYouDemo';
import LibraryPricingDemo from '../../components/blog/case-studies/LibraryPricingDemo';
import CreatorAnalyticsStudioDemo from '../../components/blog/case-studies/CreatorAnalyticsStudioDemo';
import CreatorThresholdPie from '../../components/blog/case-studies/CreatorThresholdPie';
import KnowledgeGraphDemo from '../../components/blog/case-studies/KnowledgeGraphDemo';
import SecurityGate from '../../components/blog/case-studies/SecurityGate';
import StageFlow from '../../components/blog/case-studies/StageFlow';
import SlackThankYou from '../../components/blog/case-studies/SlackThankYou';
import CycleClock from '../../components/blog/case-studies/CycleClock';
import ProcessBoard from '../../components/blog/case-studies/ProcessBoard';
import CardBoard from '../../components/blog/case-studies/CardBoard';
import ContributorTime from '../../components/blog/case-studies/ContributorTime';
import { AssistantLauncherPreview, AssistantChatPreview } from '../../components/marketing/AssistantPreview';
import AssistantGuideChat from '../../components/marketing/AssistantGuideChat';
import AssistantTrainPreview from '../../components/marketing/AssistantTrainPreview';
import ComparisonTable from '../../components/ComparisonTable';
import BlogCard from '../../components/BlogCard';
import KahanaCoverageChart from '../../components/KahanaCoverageChart';
import ResearchInsights from '../../components/ResearchInsights';
import ComparisonFunnelCta from '../../components/blog/ComparisonFunnelCta';
import { FaLinkedin, FaRegCalendarAlt, FaBookOpen, FaRegClock } from 'react-icons/fa';
import SocialShare from '../../components/SocialShare';
import { trackBlogPageViewDirect } from '../../utils/directMixpanel';
import { getBlogPostSeo, getBlogKeywords } from '../../utils/blogSeo';
import { getBlogImageUrl } from '../../utils/blog-image-url';
const { getAuthorDetails } = require('../../utils/authorUtils');

const ARTICLE_LEAD_IMAGES = {
  'case-study-selling-access': {
    src: '/assets/blog/opened-book-cover.jpg',
    alt: 'An open book',
  },
  'case-study-recommendation-engine': {
    src: '/assets/blog/librarian-cover.jpg',
    alt: 'A librarian in a library',
  },
  'case-study-reading-together': {
    src: '/assets/blog/reading-together-window.jpg',
    alt: 'Two people sitting by a window',
  },
  'case-study-creator-growth-analytics': {
    src: '/assets/blog/concert-crowd-cover.jpg',
    alt: 'A concert crowd at a live performance',
  },
  'design-process-cycle': {
    src: '/assets/blog/spiral-light-cover.jpg',
    alt: 'A spiral of bright light',
  },
};

// Function to parse HTML content and convert component tags to React components
function parseHtmlWithComponents(htmlContent) {
  if (!htmlContent) return null;
  
  // Split content by component tags
  const componentRegex = /<component name="([^"]+)"(?:\s+([^>]*))?\/>/g;
  const parts = htmlContent.split(componentRegex);
  
  const elements = [];
  let key = 0;
  
  for (let i = 0; i < parts.length; i += 3) {
    // Add HTML content before component
    if (parts[i]) {
      elements.push(
        <div 
          key={key++} 
          dangerouslySetInnerHTML={{ __html: parts[i] }} 
        />
      );
    }
    
    // Add component if it exists
    if (parts[i + 1]) {
      const componentName = parts[i + 1];
      const props = parts[i + 2] ? parseProps(parts[i + 2]) : {};
      
      switch (componentName) {
        case 'BlogBrowserComparison':
          elements.push(<BlogBrowserComparison key={key++} {...props} />);
          break;
        case 'ComparisonTable':
        case 'MaterialComparisonTable':
          elements.push(<ComparisonTable key={key++} {...props} />);
          break;
        case 'YtcReviewerCallout':
          elements.push(<YtcReviewerCallout key={key++} {...props} />);
          break;
        case 'AssistantLauncherPreview':
          elements.push(<AssistantLauncherPreview key={key++} />);
          break;
        case 'AssistantChatPreview':
          elements.push(<AssistantChatPreview key={key++} />);
          break;
        case 'AssistantGuideChat':
          elements.push(<AssistantGuideChat key={key++} />);
          break;
        case 'AssistantTrainPreview':
          elements.push(<AssistantTrainPreview key={key++} />);
          break;
        case 'CreatorAnalyticsDemo':
          elements.push(<CreatorAnalyticsDemo key={key++} />);
          break;
        case 'CreatorPlatformDemo':
          elements.push(<CreatorPlatformDemo key={key++} />);
          break;
        case 'MonetizationSecurityDemo':
          elements.push(<MonetizationSecurityDemo key={key++} />);
          break;
        case 'CaseStudyToc':
          elements.push(<CaseStudyToc key={key++} />);
          break;
        case 'AffiliateStudioDemo':
          elements.push(<AffiliateStudioDemo key={key++} />);
          break;
        case 'AffiliateProgramDemo':
          elements.push(<AffiliateProgramDemo key={key++} />);
          break;
        case 'HubSeatsDemo':
          elements.push(<HubSeatsDemo key={key++} />);
          break;
        case 'ForYouDemo':
          elements.push(<ForYouDemo key={key++} />);
          break;
        case 'LibraryPricingDemo':
          elements.push(<LibraryPricingDemo key={key++} />);
          break;
        case 'CreatorAnalyticsStudioDemo':
          elements.push(<CreatorAnalyticsStudioDemo key={key++} />);
          break;
        case 'CreatorThresholdPie':
          elements.push(<CreatorThresholdPie key={key++} />);
          break;
        case 'KnowledgeGraphDemo':
          elements.push(<KnowledgeGraphDemo key={key++} />);
          break;
        case 'SecurityGate':
          elements.push(<SecurityGate key={key++} />);
          break;
        case 'StageFlow':
          elements.push(<StageFlow key={key++} />);
          break;
        case 'SlackThankYou':
          elements.push(<SlackThankYou key={key++} />);
          break;
        case 'CycleClock':
          elements.push(<CycleClock key={key++} />);
          break;
        case 'ProcessBoard':
          elements.push(<ProcessBoard key={key++} />);
          break;
        case 'CardBoard':
          elements.push(<CardBoard key={key++} />);
          break;
        case 'ContributorTime':
          elements.push(<ContributorTime key={key++} />);
          break;
        default:
          // If component not found, render as HTML
          elements.push(
            <div 
              key={key++} 
              dangerouslySetInnerHTML={{ 
                __html: `<component name="${componentName}"${parts[i + 2] ? ' ' + parts[i + 2] : ''}/>` 
              }} 
            />
          );
      }
    }
  }
  
  return elements;
}

// Helper function to parse component props from string
function parseProps(propsString) {
  if (!propsString) return {};
  
  const props = {};
  const propRegex = /(\w+)="([^"]*)"/g;
  let match;
  
  while ((match = propRegex.exec(propsString)) !== null) {
    props[match[1]] = match[2];
  }
  
  return props;
}

function BlogHtmlBody({ content, emptyFallback = false }) {
  const rootRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.querySelectorAll('script').forEach((old) => {
      const script = document.createElement('script');
      Array.from(old.attributes).forEach((attr) => script.setAttribute(attr.name, attr.value));
      script.text = old.textContent;
      old.replaceWith(script);
    });
  }, [content]);

  if (!content) {
    if (!emptyFallback) return null;
    return (
      <div className="prose prose-lg max-w-none">
        <div className="text-gray-600">
          <p>No content available for this post.</p>
        </div>
      </div>
    );
  }

  if (Array.isArray(content)) {
    return (
      <div className="prose prose-lg max-w-none">
        {content.map((block, index) => {
          if (!block || !block.type) return null;

          switch (block.type) {
            case 'heading':
              return block.text ? (
                <h2 key={index} className="text-2xl font-bold mt-8 mb-4">{block.text}</h2>
              ) : null;
            case 'paragraph':
              return block.text ? (
                <p key={index} className="mb-4" dangerouslySetInnerHTML={{ __html: block.text }} />
              ) : null;
            case 'list':
              return block.items && Array.isArray(block.items) ? (
                <ul key={index} className="list-disc pl-6 mb-4">
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="mb-2">{item}</li>
                  ))}
                </ul>
              ) : null;
            case 'component':
              if (block.name === 'BlogBrowserComparison') {
                return (
                  <div key={index}>
                    <BlogBrowserComparison
                      {...block.props}
                    />
                  </div>
                );
              }
              if (block.name === 'ComparisonTable' || block.name === 'MaterialComparisonTable') {
                return (
                  <ComparisonTable
                    key={index}
                    {...block.props}
                  />
                );
              }
              return null;
            default:
              return null;
          }
        })}
      </div>
    );
  }

  return (
    <div className="prose prose-lg max-w-none" ref={rootRef}>
      {parseHtmlWithComponents(content)}
    </div>
  );
}

// Add default avatar and placeholder image
const DEFAULT_AVATAR = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%233C584A"%3E%3Cpath d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"%2F%3E%3C%2Fsvg%3E';

const DEFAULT_COVER = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%233C584A"%3E%3Cpath d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.96-2.36L6.5 17h11l-3.54-4.71z"%2F%3E%3C%2Fsvg%3E';

export default function BlogPost({ post }) {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [coverImage, setCoverImage] = useState(null);
  const [isLoadingImage, setIsLoadingImage] = useState(true);

  // Simplified: Direct Mixpanel tracking only (no GTM/dataLayer). Client-side only. Safe guard if no params/slug.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const slug = router?.query?.slug ?? post?.slug;
    if (!slug) return;
    trackBlogPageViewDirect({
      post_slug: slug,
      post_title: document.title,
      ...(post?.category && { blog_category: post.category }),
    });
  }, [router?.query?.slug, post?.slug, post?.category]);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Fetch image on-demand when component mounts
  useEffect(() => {
    const fetchImage = async () => {
      try {
        setIsLoadingImage(true);
        
        // Check if post has a featuredImage URL - resolve via Cloudinary for local paths
        if (post.featuredImage) {
          setCoverImage({
            src: getBlogImageUrl(post.featuredImage),
            photographer: null,
            photographer_url: null
          });
          setIsLoadingImage(false);
          return;
        }
        
        const primaryQuery = post.defaultImageQuery || suggestNatureImageQuery(post.category);
        // Use the post slug as unique identifier to prevent duplicate images
        const photo = await getRandomPhoto(primaryQuery, post.slug);
        
        if (photo) {
          setCoverImage(photo);
        } else {
          // Use placeholder if no photo found
          setCoverImage({
            src: getPlaceholderImageUrl(primaryQuery, post.slug),
            photographer: null,
            photographer_url: null
          });
        }
      } catch (error) {
        console.error('Error fetching image:', error);
        // Use placeholder on error
        const primaryQuery = post.defaultImageQuery || suggestNatureImageQuery(post.category);
        setCoverImage({
          src: getPlaceholderImageUrl(primaryQuery, post.slug),
          photographer: null,
          photographer_url: null
        });
      } finally {
        setIsLoadingImage(false);
      }
    };

    if (isClient) {
      fetchImage();
    }
  }, [isClient, post.defaultImageQuery, post.category, post.slug, post.featuredImage]);

  // Get the authors for this post using getAuthorDetails
  const postAuthors = post?.authors ? getAuthorDetails(post.authors) : [];
  const hasAuthors = postAuthors && postAuthors.length > 0;

  const categories = normalizeBlogCategories(post?.category);
  const postCategory = categories[0] || '';

  // Get related blogs that share any category (excluding current post)
  const relatedBlogs = blogIndex
    .filter((blog) => {
      if (blog.slug === post.slug) return false;
      const other = normalizeBlogCategories(blog.category);
      return categories.some((cat) => other.includes(cat));
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center" role="status" aria-live="polite">
          <p className="text-2xl font-bold text-gray-900">Loading...</p>
        </div>
      </div>
    );
  }

  const { titleTag, metaDescription, canonicalUrl } = getBlogPostSeo(post);
  const keywordsMeta = getBlogKeywords(post);
  const isBrowserPost = post.title.toLowerCase().includes('browser');

  return (
    <>
      <Head>
        <title>{titleTag}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        {keywordsMeta && <meta name="keywords" content={keywordsMeta} />}
        {isBrowserPost && <meta name="robots" content="index, follow" />}

        {/* Open Graph — CTR-friendly title/description, full URL, image dimensions */}
        <meta property="og:title" content={titleTag.replace(/\s*\|\s*Kahana Blog$/, '')} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:author" content={hasAuthors ? postAuthors.map(a => a.name).join(', ') : ''} />
        <meta property="article:section" content={postCategory} />
        {post.featuredImage && getBlogImageUrl(post.featuredImage) && (
          <>
            <meta property="og:image" content={getBlogImageUrl(post.featuredImage)} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
          </>
        )}

        {/* Twitter Card — same as OG for consistent social CTR */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={titleTag.replace(/\s*\|\s*Kahana Blog$/, '')} />
        <meta name="twitter:description" content={metaDescription} />
        {post.featuredImage && getBlogImageUrl(post.featuredImage) && <meta name="twitter:image" content={getBlogImageUrl(post.featuredImage)} />}

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: post.title,
              description: metaDescription,
              image: getBlogImageUrl(post.featuredImage) || '',
              datePublished: post.date,
              dateModified: post.date,
              author: hasAuthors ? postAuthors.map(author => ({
                '@type': 'Person',
                name: author.name,
                url: author.linkedinProfile || '',
              })) : [],
              publisher: {
                '@type': 'Organization',
                name: 'Kahana',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://kahana.io/assets/kahana_logo_transparent.svg',
                },
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': canonicalUrl,
              },
              articleSection: postCategory,
              keywords: keywordsMeta || postCategory,
            }),
          }}
        />
      </Head>

      {/* Scroll Progress Bar */}
      <div className="fixed top-16 left-0 w-full h-2 bg-[#EDE6D2] z-40">
        <div 
          id="scroll-progress-bar"
          className="h-full bg-gradient-to-r from-oasis-green-200 via-oasis-green-600 to-oasis-green-800 transition-all duration-150 ease-out"
          style={{ width: '0%' }}
        ></div>
      </div>

      <div className="min-h-screen bg-[#F7F3EA]">
        <main className="max-w-4xl mx-auto px-4 py-8">
        <article className="prose prose-lg max-w-none">
          <header className="mb-12">
            {/* Breadcrumbs for navigation */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <Breadcrumbs 
                items={[
                  { name: "Home", url: "/" },
                  { name: "Blog", url: "/blog" },
                  { name: post.title, url: `/blog/${post.slug}` },
                ]} 
              />
            </nav>

            {/* Main title */}
            <h1 className="text-4xl font-bold mb-6 text-oasis-green-800">{post.title}</h1>

            {hasAuthors ? (
              <div className="mb-6 flex flex-wrap items-center gap-4 not-prose">
                {postAuthors.map((author) => {
                  const name = author.linkedinProfile ? (
                    <a
                      href={author.linkedinProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-oasis-green-800 no-underline hover:underline"
                    >
                      {author.name}
                    </a>
                  ) : (
                    <span className="font-semibold text-oasis-green-800">{author.name}</span>
                  );
                  return (
                    <div key={author.name} className="flex items-center gap-3">
                      {author.avatar ? (
                        <Image
                          src={author.avatar}
                          alt=""
                          width={44}
                          height={44}
                          className="h-11 w-11 rounded-full object-cover"
                          unoptimized={String(author.avatar).startsWith('/') || String(author.avatar).startsWith('data:')}
                        />
                      ) : null}
                      <div className="text-sm leading-tight">
                        {name}
                        {author.role && author.role !== 'Unknown' ? (
                          <div className="text-oasis-green-700">{author.role}</div>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}

            {/* Article metadata */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <time 
                dateTime={post.date}
                className="inline-flex items-center px-3 py-1.5 text-oasis-green-800 text-sm"
              >
                <FaRegCalendarAlt className="w-4 h-4 mr-2" />
                <span className="mr-1">Published:</span>
                {isClient ? new Date(post.date).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' }).replace(/\//g, '/') : ''}
              </time>
              {categories.length > 0 && (
                <div className="inline-flex flex-wrap items-center gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat}
                      href={`/blog?category=${encodeURIComponent(cat)}`}
                      className="inline-flex items-center px-3 py-1.5 text-oasis-green-800 text-sm hover:text-oasis-green-700 transition-colors rounded-full border border-oasis-green-100 hover:bg-oasis-green-50"
                    >
                      <FaBookOpen className="w-3.5 h-3.5 mr-1.5" />
                      <span>{cat}</span>
                    </Link>
                  ))}
                </div>
              )}
              <div className="inline-flex items-center px-3 py-1.5 text-oasis-green-800 text-sm">
                <FaRegClock className="w-4 h-4 mr-2" />
                <span>{post.readingTime} min read</span>
              </div>
            </div>

            {/* Article excerpt */}
            <p className="text-xl text-oasis-green-800 mb-8 leading-relaxed">{post.excerpt}</p>

            {ARTICLE_LEAD_IMAGES[post.slug] ? (
              <figure className="relative mb-8 h-[400px] w-full overflow-hidden rounded-xl bg-gray-100">
                <Image
                  src={ARTICLE_LEAD_IMAGES[post.slug].src}
                  alt={ARTICLE_LEAD_IMAGES[post.slug].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                  className="object-cover"
                  priority
                />
              </figure>
            ) : null}

            {/* Cover Image */}
            {/*
            <figure className="relative w-full h-[400px] mb-8 rounded-xl overflow-hidden bg-gray-100">
              {isClient && coverImage?.src ? (
                <>
                  <Image
                    src={coverImage.src}
                    alt={`Cover image for ${post.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                    className="object-cover"
                    priority
                    onError={(e) => {
                      e.target.src = DEFAULT_COVER;
                    }}
                  />
                  {coverImage.photographer && (
                    <figcaption className="absolute bottom-4 right-4 text-sm text-white bg-black/70 px-3 py-2 rounded-md backdrop-blur-sm">
                      Photo by <a href={coverImage.photographer_url} target="_blank" rel="noopener noreferrer" className="text-white hover:text-oasis-green-200 transition-colors">{coverImage.photographer}</a> on Pexels
                    </figcaption>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                  <div className="text-gray-500">Loading cover image...</div>
                </div>
              )}
            </figure>
            */}

          </header>

          <BlogHtmlBody content={post.content} emptyFallback />

          {post.coverage && (
            <KahanaCoverageChart
              coverage={post.coverage}
              companyName={post.coverageCompanyName}
            />
          )}

          <BlogHtmlBody content={post.contentAfter} />

          {post.researchInsights && (
            <ResearchInsights insights={post.researchInsights} />
          )}

          <ComparisonFunnelCta />
          
          {isClient && (
            <SocialShare 
              title={post.title} 
              url={`https://kahana.io/blog/${post.slug}`}
              excerpt={post.excerpt}
            />
          )}
        </article>
      </main>

      {relatedBlogs.length > 0 && (
        <section className="not-prose border-t border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-2xl font-bold text-oasis-green-800 mb-2">
              More {postCategory} articles
            </h2>
            <p className="text-oasis-green-800 mb-8">
              Explore more articles about{' '}
              <Link
                href={`/blog?category=${encodeURIComponent(postCategory)}`}
                className="text-[#8A6622] hover:text-oasis-green-800 font-semibold underline"
              >
                {postCategory}
              </Link>
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedBlogs.map((relatedPost) => (
                <BlogCard
                  key={relatedPost.slug}
                  post={{ ...relatedPost, authors: getAuthorDetails(relatedPost.authors) }}
                />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href={`/blog?category=${encodeURIComponent(postCategory)}`}
                className="btn-secondary inline-flex items-center justify-center px-6 py-3 text-base no-underline hover:no-underline focus:no-underline"
              >
                <span>View All {postCategory} Articles</span>
                <svg className="ml-2 -mr-1 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}
      </div>

      {/* Scroll Progress Script */}
      <script dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener('DOMContentLoaded', function() {
            function updateProgress() {
              const scrollTop = window.pageYOffset;
              const docHeight = document.documentElement.scrollHeight - window.innerHeight;
              const scrollPercent = (scrollTop / docHeight) * 100;
              
              // Update scroll progress bar
              const progressBar = document.getElementById('scroll-progress-bar');
              if (progressBar) {
                progressBar.style.width = Math.min(scrollPercent, 100) + '%';
              }
            }
            
            window.addEventListener('scroll', updateProgress);
            updateProgress(); // Initial call
          });
        `
      }} />
    </>
  );
}

export async function getStaticPaths() {
  try {
    // Generate paths from blog-index.js
    const paths = blogIndex
      .filter((post) => !String(post.slug || "").startsWith("kahana-vs-"))
      .map((post) => ({
        params: { slug: post.slug },
      }));

    return {
      paths,
      fallback: 'blocking', // Changed from false to 'blocking' for on-demand static generation
    };
  } catch (error) {
    return {
      paths: [],
      fallback: false,
    };
  }
}

export async function getStaticProps({ params }) {
  try {
    // First check if the post exists in the blog index
    const postInIndex = blogIndex.find(post => post.slug === params.slug);
    if (!postInIndex) {
      return { notFound: true };
    }

    // Load the specific blog post JSON file using require
    let postContent;
    try {
      postContent = require(`../../data/blog/${params.slug}.json`);
    } catch (error) {
      console.error(`Error loading blog content for ${params.slug}:`, error);
      // If we can't load the content, use the index data
      postContent = postInIndex;
    }

    // Don't fetch images during build - let them load on-demand
    return {
      props: {
        post: postContent,
      },
      // Revalidate every hour
      revalidate: 3600,
    };
  } catch (error) {
    console.error('Error in getStaticProps:', error);
    return {
      props: {
        post: postInIndex,
      },
      revalidate: 3600,
    };
  }
} 