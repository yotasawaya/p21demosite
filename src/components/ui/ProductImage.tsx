import Image from "next/image";

/** 1x1 透過に近いクリーム色 blur プレースホルダー */
const BLUR =
  "data:image/gif;base64,R0lGODlhAQABAPAAAPr6+AAAACwAAAAAAQABAAACAkQBADs=";

interface Props {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * next/image ラッパー。fill レイアウト前提なので、
 * 親要素に relative と aspect 比を指定して使う。
 */
export default function ProductImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={BLUR}
      className={`object-cover ${className}`}
    />
  );
}
