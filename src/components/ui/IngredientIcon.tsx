import { IngredientIconName } from "@/data/products";

interface Props {
  name: IngredientIconName;
  className?: string;
  size?: number;
}

/**
 * すべて stroke-width: 1 の細線アイコン。
 * currentColor を継承するので、親で text-color を指定して色を変える。
 */
const paths: Record<IngredientIconName, React.ReactNode> = {
  repair: (
    <>
      <path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),
  moisture: (
    <path d="M12 3.5C12 3.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 3.5 12 3.5z" />
  ),
  heat: (
    <>
      <path d="M8.5 21c-2-2-2-4.5 0-6.5 1.5-1.5 1.8-3 1-4.5 2.5 1 4 3 3.5 5.5" />
      <path d="M14 21c1.6-1.4 2-3.4 1-5.2 1.8.8 3 2.6 3 4.6" />
      <path d="M9 9.5C7.5 6.5 9 4 12 3c-.8 2 0 3.4 1.5 4.6C15.6 9.2 16 12 14.5 14" />
    </>
  ),
  color: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18 3 3 0 0 0 0-6 2 2 0 0 1 0-4 5 5 0 0 0 0-8z" />
      <circle cx="8.5" cy="10" r="0.6" />
      <circle cx="12" cy="7.5" r="0.6" />
      <circle cx="15.5" cy="10" r="0.6" />
    </>
  ),
  silk: (
    <path d="M3 8c3 0 3 3 6 3s3-3 6-3 3 3 6 3M3 14c3 0 3 3 6 3s3-3 6-3 3 3 6 3" />
  ),
  humidity: (
    <>
      <path d="M4 8c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2" />
      <path d="M9 14.5C9 16 8 17 8 18a2 2 0 0 0 4 0c0-1-1-2-1-3.5" opacity="0.9" />
      <path d="M16 13.5c0 1.5-1 2-1 3a1.6 1.6 0 0 0 3.2 0c0-1-1-1.5-1-3" />
    </>
  ),
  plant: (
    <>
      <path d="M12 21v-9" />
      <path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z" />
      <path d="M12 14c0-3.5 3-5.5 7-5.5 0 3.5-3 5.5-7 5.5z" />
    </>
  ),
  capsule: (
    <>
      <rect x="3.5" y="7" width="17" height="10" rx="5" />
      <path d="M12 7v10" />
      <circle cx="7.8" cy="12" r="1" />
      <circle cx="16.2" cy="12" r="1" />
    </>
  ),
  camellia: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 9c1-2.5 3.5-2.5 4.5-1-.5 1.8-2.5 2.2-4.5 1z" />
      <path d="M15 12c2.5-1 3-3.5 1.5-4.5-1.5.8-2 2.8-1.5 4.5z" />
      <path d="M12 15c-1 2.5-3.5 2.5-4.5 1 .5-1.8 2.5-2.2 4.5-1z" />
      <path d="M9 12c-2.5 1-3 3.5-1.5 4.5 1.5-.8 2-2.8 1.5-4.5z" />
    </>
  ),
  truffle: (
    <>
      <path d="M12 5c4 0 7 3 7 6.5S16 19 12 19s-7-3-7-7.5S8 5 12 5z" />
      <circle cx="9.5" cy="10.5" r="0.5" />
      <circle cx="13" cy="9.5" r="0.5" />
      <circle cx="14.5" cy="13" r="0.5" />
      <circle cx="10" cy="14" r="0.5" />
    </>
  ),
  bounce: (
    <>
      <path d="M4 18c2-4 3-9 5-9s2.5 5 4 5 2.5-4 3.5-6" />
      <path d="M4 20h16" opacity="0.5" />
    </>
  ),
};

export default function IngredientIcon({
  name,
  className = "",
  size = 32,
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[name] ?? paths.repair}
    </svg>
  );
}
