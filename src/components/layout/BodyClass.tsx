/**
 * The theme's CSS keys off per-page <body> classes (template-resell,
 * template-cloud, ...), but <body> lives in the shared root layout. This sets
 * the class with a tiny inline script that runs while the page is parsed, so
 * there is no flash of unstyled content. <body> has suppressHydrationWarning
 * for this attribute.
 */
export function BodyClass({ className }: { className: string }) {
  const script = `document.body.className=${JSON.stringify(className)};`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
