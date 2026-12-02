import logo from "@/src/assets/plant_pals.png";
import Image from "next/image";
import Link from "next/link";

type TProps = {
  className?: string;
  size?: "sm" | "md";
  onClick?: () => void;
};

// The logo image is a leaf-shaped "P", so the wordmark reads "P·lant Pals".
export default function BrandLogo({ className = "", size = "md", onClick }: TProps) {
  const img = size === "sm" ? 30 : 36;
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Plant Pals home"
      className={`group flex items-end gap-0.5 ${className}`}
    >
      <Image
        src={logo}
        alt=""
        width={img}
        height={img}
        priority
        className="origin-bottom transition-transform duration-500 group-hover:-rotate-6"
      />
      <span className="mb-0.5 flex items-baseline font-display leading-none">
        <span
          className={`${size === "sm" ? "text-2xl" : "text-[1.75rem]"} -ml-1.5 font-semibold text-common-700 dark:text-common-300`}
        >
          lant
        </span>
        <span
          className={`${size === "sm" ? "text-lg" : "text-xl"} ml-1 font-medium italic text-common-500 dark:text-common-400`}
        >
          Pals
        </span>
      </span>
    </Link>
  );
}
