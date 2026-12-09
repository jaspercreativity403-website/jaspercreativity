import Image from "next/image";
import type { Product } from "@/lib/types";

type ProductArtworkProps = {
  product: Product;
  sizes: string;
  priority?: boolean;
  imageClassName?: string;
  bouquetClassName?: string;
};

export function ProductArtwork({
  product,
  sizes,
  priority = false,
  imageClassName = "object-contain",
  bouquetClassName = "",
}: ProductArtworkProps) {
  if (product.imagePresentation === "photo") {
    return <Image draggable={false} src={product.image} alt={product.imageAlt} fill priority={priority} sizes={sizes} className={`${imageClassName} pointer-events-none select-none !object-cover !p-0`} />;
  }

  if (product.category !== "Vessels") {
    return <Image draggable={false} src={product.image} alt={product.imageAlt} fill priority={priority} sizes={sizes} className={`${imageClassName} pointer-events-none select-none`} />;
  }

  return <>
    <div className={`pointer-events-none absolute inset-x-[4%] top-[1%] z-0 h-[52%] ${bouquetClassName}`}>
      <Image draggable={false} src="/images/realistic-bouquet.png" alt="" fill sizes={sizes} className="pointer-events-none select-none object-contain object-top drop-shadow-[0_16px_14px_rgba(45,31,22,.14)]" />
    </div>
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[78%]">
      <Image draggable={false} src={product.image} alt={product.imageAlt} fill priority={priority} sizes={sizes} className={`${imageClassName} pointer-events-none select-none`} />
    </div>
  </>;
}
