/**
 * Supported language codes for translation
 */
export type Language = "en" | "hi" | "fr" | "de" | "es";

/**
 * Props for the LanguageSelector component
 */
export interface LanguageSelectorProps {
  value: Language;
  onChange: (language: Language) => void;
  label: string;
}

/**
 * Props for the TranslationBox component
 */
export interface TranslationBoxProps {
  value: string;
  onChange?: (text: string) => void;
  onTranslate?: () => void;
  placeholder: string;
  readOnly?: boolean;
  isLoading?: boolean;
}

/**
 * Props for the SwapButton component
 */
export interface SwapButtonProps {
  onClick: () => void;
}
