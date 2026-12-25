import Image from "next/image";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

const sizeConfig = {
  sm: { display: 40, className: "size-10" },
  lg: { display: 50, className: "size-10 sm:size-[50px]" },
} as const;

type BrandLogoProps = {
  size?: keyof typeof sizeConfig;
  className?: string;
};

export function BrandLogo({ size = "sm", className }: BrandLogoProps) {
  const { display, className: sizeClassName } = sizeConfig[size];

  return (
    <Image
      src={brand.logoSrc}
      alt=""
      width={380}
      height={380}
      sizes={`${display}px`}
      className={cn(
        sizeClassName,
        "shrink-0 rounded-full object-cover",
        className,
      )}
      preload={size === "lg"}
    />
  );
}
