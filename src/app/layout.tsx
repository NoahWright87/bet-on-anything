import type { Metadata } from "next";
import "@noahwright/design/styles.css";
import "./globals.css";
import SiteShell from "../components/SiteShell";
import { theme, darkTheme } from "../lib/theme";
import { buildThemeCss } from "../lib/themeCss";
import { COPY } from "../content/copy";

export const metadata: Metadata = {
  title: COPY.site.name.text,
  description: COPY.site.metaDescription.text,
};

// Applies the saved (or system) theme before first paint so there is no flash.
// Mirrors initThemeMode() from @noahwright/design, which can't run before hydration.
const themeInit = `(function(){try{var m=localStorage.getItem("nw-theme-mode");if(m!=="dark"&&m!=="light"){m=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=m}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style id="nw-theme" dangerouslySetInnerHTML={{ __html: buildThemeCss(theme, darkTheme) }} />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
