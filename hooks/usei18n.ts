// hooks/useI18n.ts
import en from "@/locales/en.json";
import es from "@/locales/es.json";
import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";
import { useCallback, useEffect, useRef, useState } from "react";

const i18n = new I18n({ en, es });
i18n.enableFallback = true;
i18n.locale = getLocales()[0].languageCode || "en";

export default function useI18n() {
  const [locale, setLocale] = useState(i18n.locale);
  const localeRef = useRef(locale);

  useEffect(() => {
    localeRef.current = locale;
    i18n.locale = locale;
  }, [locale]);

  const t = useCallback((key: string, params?: Record<string, any>) => {
    return i18n.t(key, params);
  }, []);

  const setLanguage = useCallback((newLocale: string) => {
    setLocale(newLocale);
  }, []);

  return { t, locale, setLanguage };
}
