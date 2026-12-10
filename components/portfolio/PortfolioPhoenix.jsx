import dynamic from 'next/dynamic';

const DotLottieReact = dynamic(
  () =>
    import('@lottiefiles/dotlottie-react').then((mod) => ({
      default: mod.DotLottieReact,
    })),
  { ssr: false },
);

/**
 * Compact phoenix mark for Ask Kahana / assistant cues in portfolio UI mocks.
 * Client-only - DotLottie is not safe to SSR in the Pages router.
 */
export default function PortfolioPhoenix({ size = 22, className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <DotLottieReact
        src="/images/hero-phoenix.json"
        loop
        autoplay
        style={{ width: size, height: size }}
      />
    </span>
  );
}
