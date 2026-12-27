import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "header" | "footer";
}

export function BrandLogo({ variant = "header" }: BrandLogoProps) {
  const isHeader = variant === "header";

  return (
    <div className="inline-flex items-center select-none">
      <Image
        src="/images/logo-dark-bg.png"
        alt="RK INFRA ELECTROMECH PRIVATE LIMITED"
        width={220}
        height={75}
        priority={isHeader}
        className={isHeader ? "h-10 sm:h-11 w-auto" : "h-14 sm:h-16 w-auto"}
      />
    </div>
  );
}
