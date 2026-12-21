"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Docs-only: the language switch for the RTL examples, the same API as
// shadcn/ui's docs (useTranslation, Translations), so their examples port
// as they are.

export type Language = "en" | "ar" | "he";
export type Direction = "ltr" | "rtl";

export type Translations<
  T extends Record<string, string> = Record<string, string>,
> = Record<Language, { dir: Direction; locale?: string; values: T }>;

const LANGUAGE_OPTIONS = [
  { label: "English", value: "en" },
  { label: "Arabic (العربية)", value: "ar" },
  { label: "Hebrew (עברית)", value: "he" },
] as const;

const DIRECTIONS: Record<Language, Direction> = {
  ar: "rtl",
  en: "ltr",
  he: "rtl",
};

const isLanguage = (value: unknown): value is Language =>
  LANGUAGE_OPTIONS.some((option) => option.value === value);

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

/** An example's strings and direction in the picked language. */
export function useTranslation<T extends Record<string, string>>(
  translations: Translations<T>,
  defaultLanguage: Language = "ar"
) {
  const context = useContext(LanguageContext);
  const [localLanguage, setLocalLanguage] = useState<Language>(defaultLanguage);
  const language = context?.language ?? localLanguage;
  const setLanguage = context?.setLanguage ?? setLocalLanguage;
  const { dir, locale, values: t } = translations[language];
  return { dir, language, locale, setLanguage, t };
}

/** Wraps an RTL example: a language picker above it, and the picked
 * language's direction (dir, and Base UI's DirectionProvider) around it. */
export function RtlPreview({
  children,
  defaultLanguage = "ar",
}: {
  children: ReactNode;
  defaultLanguage?: Language;
}) {
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const value = useMemo(() => ({ language, setLanguage }), [language]);
  const direction = DIRECTIONS[language];

  const onLanguageChange = useCallback((next: unknown) => {
    if (isLanguage(next)) {
      setLanguage(next);
    }
  }, []);

  return (
    <LanguageContext.Provider value={value}>
      <div className="flex w-full flex-col items-center gap-6">
        <Select
          items={LANGUAGE_OPTIONS}
          onValueChange={onLanguageChange}
          value={language}
        >
          <SelectTrigger aria-label="Language" className="w-44" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {LANGUAGE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <DirectionProvider direction={direction}>
          <div
            className="flex w-full flex-wrap items-center justify-center gap-4"
            dir={direction}
            lang={language}
          >
            {children}
          </div>
        </DirectionProvider>
      </div>
    </LanguageContext.Provider>
  );
}
