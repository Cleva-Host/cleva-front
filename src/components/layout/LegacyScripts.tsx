"use client";

import { useEffect } from "react";

// order matters: plugins.min.js bundles jQuery, which the others depend on
const THEME_SCRIPTS = ["/assets/js/plugins.min.js", "/assets/js/currency/app.js", "/assets/js/main.js"];

let started = false;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(el);
  });
}

/**
 * Loads the original jQuery theme scripts (sliders, menus, preloader, currency
 * switcher, ...) after React has hydrated, so they never mutate DOM that React
 * is still reconciling. Navigation uses full page loads, so this runs once per
 * page, like the PHP site did.
 */
export function LegacyScripts() {
  useEffect(() => {
    if (started) return;
    started = true;
    (async () => {
      for (const src of THEME_SCRIPTS) await loadScript(src);
    })().catch((error: unknown) => {
      console.error("[cleva] theme scripts failed to load", error);
      document.body.classList.add("loaded"); // never leave the preloader covering the page
    });
  }, []);
  return null;
}
