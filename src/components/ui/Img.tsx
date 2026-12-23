import Image, { type ImageProps } from "next/image";

/** True for a path or address the browser can load. */
export const isImageSrc = (src: string | undefined): src is string =>
  Boolean(src && /^(\/(?!\/)|https?:\/\/)\S+$/.test(src));

/**
 * next/image that survives hand-typed addresses. Anything outside /public is
 * served as is, and an address that cannot work renders nothing. Otherwise one
 * typo in the admin would take the whole page down.
 */
export default function Img({ src, alt, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  if (!isImageSrc(src)) return null;
  return <Image src={src} alt={alt} unoptimized={!src.startsWith("/")} {...props} />;
}
