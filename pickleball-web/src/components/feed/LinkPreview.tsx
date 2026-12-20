import { externalLink } from '@/lib/media';

export default function LinkPreview({ url }: { url: string }) {
  const href = externalLink(url);
  if (!href) return null;
  return <a className="break-all text-sm text-primary underline" href={href}
    target="_blank" rel="noopener noreferrer nofollow ugc">{url}</a>;
}
