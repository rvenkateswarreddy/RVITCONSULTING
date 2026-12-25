import Image from "next/image";

type BrandLogoProps = {
  inverse?: boolean;
  compact?: boolean;
  className?: string;
};

export default function BrandLogo({
  inverse = false,
  compact = false,
  className = "",
}: BrandLogoProps) {
  return (
    <span
      role="img"
      aria-label="RV IT Consulting"
      dir="ltr"
      translate="no"
      className={`notranslate inline-flex shrink-0 items-center ${
        inverse ? "rounded bg-white px-2.5 py-1.5 shadow-sm" : ""
      } ${className}`}
    >
      <Image
        src="/assets/brand/rv-it-logo-mark.png"
        alt=""
        width={567}
        height={302}
        priority
        className={`w-auto object-contain ${
          compact ? "h-7" : inverse ? "h-10" : "h-9"
        }`}
        sizes={compact ? "52px" : inverse ? "76px" : "68px"}
      />
      <span
        className="ml-2 font-sans text-[16px] font-bold tracking-[0.16em] text-[#071C39]"
        aria-hidden="true"
      >
        IT
      </span>
    </span>
  );
}
