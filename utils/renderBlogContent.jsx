import React from 'react';
import BlogBrowserComparison from '../components/BlogBrowserComparison';
import YtcReviewerCallout from '../components/blog/YtcReviewerCallout';
import CreatorAnalyticsDemo from '../components/blog/case-studies/CreatorAnalyticsDemo';
import CreatorPlatformDemo from '../components/blog/case-studies/CreatorPlatformDemo';
import MonetizationSecurityDemo from '../components/blog/case-studies/MonetizationSecurityDemo';
import CaseStudyToc from '../components/blog/case-studies/CaseStudyToc';
import AffiliateStudioDemo from '../components/blog/case-studies/AffiliateStudioDemo';
import AffiliateProgramDemo from '../components/blog/case-studies/AffiliateProgramDemo';
import HubSeatsDemo from '../components/blog/case-studies/HubSeatsDemo';
import ForYouDemo from '../components/blog/case-studies/ForYouDemo';
import LibraryPricingDemo from '../components/blog/case-studies/LibraryPricingDemo';
import CreatorAnalyticsStudioDemo from '../components/blog/case-studies/CreatorAnalyticsStudioDemo';
import CreatorThresholdPie from '../components/blog/case-studies/CreatorThresholdPie';
import KnowledgeGraphDemo from '../components/blog/case-studies/KnowledgeGraphDemo';
import SecurityGate from '../components/blog/case-studies/SecurityGate';
import StageFlow from '../components/blog/case-studies/StageFlow';
import SlackThankYou from '../components/blog/case-studies/SlackThankYou';
import CycleClock from '../components/blog/case-studies/CycleClock';
import ProcessBoard from '../components/blog/case-studies/ProcessBoard';
import CardBoard from '../components/blog/case-studies/CardBoard';
import ContributorTime from '../components/blog/case-studies/ContributorTime';
import TeamCyclePeek from '../components/work/TeamCyclePeek';
import ComparisonTable from '../components/ComparisonTable';
import {
  AssistantLauncherPreview,
  AssistantChatPreview,
} from '../components/marketing/AssistantPreview';
import AssistantGuideChat from '../components/marketing/AssistantGuideChat';
import AssistantTrainPreview from '../components/marketing/AssistantTrainPreview';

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

/**
 * Parse blog HTML that may include <component name="..." /> tags.
 * @param {string} htmlContent
 * @param {{ skipComponents?: string[] }} [options]
 */
export function parseHtmlWithComponents(htmlContent, options = {}) {
  if (!htmlContent) return null;

  const skip = new Set(options.skipComponents || []);
  const componentRegex = /<component name="([^"]+)"(?:\s+([^>]*))?\/>/g;
  const parts = htmlContent.split(componentRegex);

  const elements = [];
  let key = 0;

  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) {
      elements.push(
        <div key={key++} dangerouslySetInnerHTML={{ __html: parts[i] }} />,
      );
    }

    if (parts[i + 1]) {
      const componentName = parts[i + 1];
      if (skip.has(componentName)) {
        continue;
      }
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
        case 'TeamCyclePeek':
          elements.push(
            <figure key={key++} className="not-prose my-8 rounded-2xl border border-[#E4D9C4] bg-white p-4 sm:p-5">
              <TeamCyclePeek full />
            </figure>,
          );
          break;
        default:
          elements.push(
            <div
              key={key++}
              dangerouslySetInnerHTML={{
                __html: `<component name="${componentName}"${
                  parts[i + 2] ? ` ${parts[i + 2]}` : ''
                }/>`,
              }}
            />,
          );
      }
    }
  }

  return elements;
}

/** Strip the first lead paragraph from blog HTML (used when overview already shows it). */
export function stripLeadParagraph(htmlContent) {
  if (!htmlContent) return htmlContent;
  return htmlContent.replace(/^\s*<p class="lead">[\s\S]*?<\/p>\s*/i, '');
}

/** Extract plain text from the first lead paragraph. */
export function extractLeadText(htmlContent) {
  if (!htmlContent) return '';
  const match = htmlContent.match(/<p class="lead">([\s\S]*?)<\/p>/i);
  if (!match) return '';
  return match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}
