"use client";

import { ElementType } from "react";
import { useLanguage } from "@/providers/language-provider";
import type { Localized } from "@/types/content";
import { cn } from "@/lib/utils";

type Props<T extends ElementType> = {
  as?: T;
  text: Localized;
  className?: string;
  secondaryClassName?: string;
};

const defaultElement = "span";

export const LocalizedText = <T extends ElementType = typeof defaultElement>({
  as,
  text,
  className,
  secondaryClassName
}: Props<T>) => {
  const Component = as ?? defaultElement;
  const { language, secondary, showSecondary } = useLanguage();
  const primaryCopy = text[language];
  const secondaryCopy = text[secondary];

  return (
    <Component
      className={cn("block leading-snug", className)}
      aria-label={`${primaryCopy} / ${secondaryCopy}`}
    >
      <span lang={language}>{primaryCopy}</span>
      {showSecondary && (
        <span lang={secondary} className={cn("mt-1 block text-sm text-slate-400", secondaryClassName)}>
          {secondaryCopy}
        </span>
      )}
    </Component>
  );
};
