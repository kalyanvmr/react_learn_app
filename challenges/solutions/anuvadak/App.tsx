import { useCallback, useState, useRef } from "react";

import { Language } from "./types";
import { LanguageSelector } from "./components/LanguageSelector";
import { SwapButton } from "./components/SwapButton";
import { TranslationBox } from "./components/TranslationBox";
import styles from "./App.module.css";

const App = () => {
  const generation = useRef(0);
  const invalidate = () => {
    generation.current++;
    setIsLoading(false);
    setError(null);
  };
  const [fromLanguage, setFromLanguage] = useState<Language>("en");
  const [toLanguage, setToLanguage] = useState<Language>("hi");
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) return;

    const request = ++generation.current;
    setIsLoading(true);
    setError(null);

    try {
      const phrases = [
        { en: "hello", hi: "नमस्ते", es: "hola", fr: "bonjour", de: "hallo" },
        {
          en: "thank you",
          hi: "धन्यवाद",
          es: "gracias",
          fr: "merci",
          de: "danke",
        },
        { en: "water", hi: "पानी", es: "agua", fr: "eau", de: "wasser" },
      ];
      await new Promise((resolve) => setTimeout(resolve, 350));
      if (request !== generation.current) return;
      const match = phrases.find(
        (row) => row[fromLanguage] === inputText.trim().toLowerCase(),
      );
      if (!match)
        throw new Error(
          "No offline match. Try hello, thank you or water in English.",
        );
      setTranslatedText(match[toLanguage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setTranslatedText("");
    } finally {
      if (request === generation.current) setIsLoading(false);
    }
  }, [inputText, fromLanguage, toLanguage]);
  const handleSwap = useCallback(() => {
    invalidate();
    setFromLanguage(toLanguage);
    setToLanguage(fromLanguage);
    setInputText(translatedText);
    setTranslatedText(inputText);
  }, [fromLanguage, toLanguage, inputText, translatedText]);

  const handleFromLanguageChange = useCallback((language: Language) => {
    invalidate();
    setFromLanguage(language);
  }, []);

  const handleToLanguageChange = useCallback((language: Language) => {
    invalidate();
    setToLanguage(language);
  }, []);

  const handleInputChange = useCallback((text: string) => {
    invalidate();
    setInputText(text);
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Anuvadak</h1>
      <p className={styles.subtitle}>
        Offline dictionary · Try hello, thank you or water
      </p>

      <div className={styles.translationContainer}>
        <div className={styles.languageSelectors}>
          <LanguageSelector
            value={fromLanguage}
            onChange={handleFromLanguageChange}
            label="From"
          />
          <SwapButton onClick={handleSwap} />
          <LanguageSelector
            value={toLanguage}
            onChange={handleToLanguageChange}
            label="To"
          />
        </div>

        <div className={styles.translationBoxes}>
          <TranslationBox
            value={inputText}
            onChange={handleInputChange}
            onTranslate={handleTranslate}
            placeholder="Enter text to translate..."
            isLoading={isLoading}
          />
          <TranslationBox
            value={translatedText}
            readOnly
            placeholder="Translation will appear here..."
            isLoading={isLoading}
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  );
};

export default App;
