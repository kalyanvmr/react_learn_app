import { useCallback } from "react";
import { Language, LanguageSelectorProps } from "../types";
import styles from "./LanguageSelector.module.css";

const languages: { code: Language; name: string }[] = [
  { code: "en", name: "English" },
  { code: "hi", name: "Hindi" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
];

/**
 * A dropdown selector for choosing languages
 * @param {LanguageSelectorProps} props - Component props
 * @returns {JSX.Element} LanguageSelector component
 */
export const LanguageSelector = ({
  value,
  onChange,
  label,
}: LanguageSelectorProps) => {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange(e.target.value as Language);
    },
    [onChange],
  );

  return (
    <div className={styles.container}>
      <label className={styles.label}>{label}</label>
      <select value={value} onChange={handleChange} className={styles.select}>
        {languages.map(({ code, name }) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
};
