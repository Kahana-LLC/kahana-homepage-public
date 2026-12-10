import { useEffect, useState } from 'react';

/**
 * Renders a curated Kahana custom icon (SVG) with currentColor tinting.
 * Icons live in /public/assets/kahana-icons/{name}.svg
 */
export default function KahanaIcon({
  name,
  className = 'h-5 w-5',
  title,
}) {
  const [markup, setMarkup] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch(`/assets/kahana-icons/${name}.svg`)
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => {
        if (cancelled || !text) return;
        // Force svg to fill the wrapper
        const patched = text
          .replace(/<svg\b([^>]*)>/, (match, attrs) => {
            let next = attrs
              .replace(/\swidth="[^"]*"/g, '')
              .replace(/\sheight="[^"]*"/g, '')
              .replace(/\sclass="[^"]*"/g, '');
            return `<svg${next} class="h-full w-full" aria-hidden="true">`;
          });
        setMarkup(patched);
      })
      .catch(() => {
        if (!cancelled) setMarkup('');
      });
    return () => {
      cancelled = true;
    };
  }, [name]);

  if (!markup) {
    return (
      <span
        className={`inline-block flex-shrink-0 rounded-sm bg-current/10 ${className}`}
        aria-hidden={!title}
        title={title}
      />
    );
  }

  return (
    <span
      className={`inline-flex flex-shrink-0 items-center justify-center ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
