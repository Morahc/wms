"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { fonts } from "@/config/fonts";
import { fontStorageKey } from "@/config/preferences";

type Font = (typeof fonts)[number];

const isFont = (value: string | null): value is Font => fonts.includes(value as Font);

interface FontContextType {
  font: Font;
  setFont: (font: Font) => void;
}

const FontContext = createContext<FontContextType | undefined>(undefined);

export const FontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Start from the default on both server and client, then load the stored font after hydration
  const [font, _setFont] = useState<Font>(fonts[0]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const storedFont = localStorage.getItem(fontStorageKey);
    if (isFont(storedFont)) _setFont(storedFont);
    setLoaded(true);
  }, []);

  useEffect(() => {
    // Until the stored font is loaded, leave the class set by the inline script in the root layout
    if (!loaded) return;

    // The font-* utilities need the next/font variables, which are set on <body>
    const root = window.document.body;
    [...root.classList].forEach((cls) => {
      if (cls.startsWith("font-")) root.classList.remove(cls);
    });
    root.classList.add(`font-${font}`);
  }, [font, loaded]);

  const setFont = (font: Font) => {
    localStorage.setItem(fontStorageKey, font);
    _setFont(font);
  };

  return <FontContext value={{ font, setFont }}>{children}</FontContext>;
};

export const useFont = () => {
  const context = useContext(FontContext);
  if (!context) {
    throw new Error("useFont must be used within a FontProvider");
  }
  return context;
};
