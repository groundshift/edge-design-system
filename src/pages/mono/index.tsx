import { useTranslation } from "react-i18next";
import { SwitchTab } from "@/components/SwitchTab";
import { TooltipProvider } from "@/components/Tooltip";
import { LANGUAGES } from "@/i18n/languages";
import { useLanguage } from "@/i18n/useLanguage";
import { THEME_OPTIONS } from "@/theme/themeOptions";
import { useTheme } from "@/theme/useTheme";
import { FoundationsSection } from "./sections/FoundationsSection";
import { ButtonsSection } from "./sections/ButtonsSection";
import { BadgesSection } from "./sections/BadgesSection";
import { FormsSection } from "./sections/FormsSection";
import { ControlsSection } from "./sections/ControlsSection";
import { TooltipSection } from "./sections/TooltipSection";
import { OverlaysSection } from "./sections/OverlaysSection";
import { TablesSection } from "./sections/TablesSection";
import { FeedbackSection } from "./sections/FeedbackSection";
import { LayoutSection } from "./sections/LayoutSection";
import { ChartsSection } from "./sections/ChartsSection";
import { DashboardSection } from "./sections/DashboardSection";
import { ShellSection } from "./sections/ShellSection";

const NAV = [
  ["foundations", "Foundations"],
  ["shell", "Shell"],
  ["buttons", "Buttons"],
  ["badges", "Badges & chips"],
  ["forms", "Forms"],
  ["controls", "Toggle · tabs · date"],
  ["tooltip", "Tooltip"],
  ["overlays", "Dialogs & menus"],
  ["tables", "Tables"],
  ["feedback", "Feedback"],
  ["layout", "Layout"],
  ["charts", "Charts"],
  ["dashboard", "Dashboard"],
] as const;

/**
 * A theme preview for checking components in both themes. It only changes
 * this browser (setPreference, no API): the gallery is public, and users
 * pick their theme in Settings → Appearance or the profile menu.
 */
const ThemeSwitch = () => {
  const { t } = useTranslation();
  const { preference, setPreference } = useTheme();
  const themes = THEME_OPTIONS.map(({ value, labelKey }) => ({
    value,
    label: t(labelKey),
  }));
  return (
    <div className="space-y-1.5">
      <p className="font-mono text-xxs uppercase tracking-wider text-neutral-500">
        Theme preview
      </p>
      <SwitchTab
        options={themes}
        value={preference}
        onChange={(value) => {
          const next = themes.find((theme) => theme.value === value);
          if (next) setPreference(next.value);
        }}
      />
      <p className="text-xxs text-neutral-400">This browser only</p>
    </div>
  );
};

/**
 * A language preview for checking components in every language and font
 * set. Like the theme preview it only changes this browser (no API); the
 * gallery's own copy stays English.
 */
const LanguageSwitch = () => {
  const { language, setLanguage } = useLanguage();
  // Short codes fit the 208px sidebar; the real picker (L1) shows each
  // language's own name.
  const languages = LANGUAGES.map((value) => ({
    value,
    label: value.slice(0, 2).toUpperCase(),
  }));
  return (
    <div className="space-y-1.5">
      <p className="font-mono text-xxs uppercase tracking-wider text-neutral-500">
        Language preview
      </p>
      <SwitchTab
        options={languages}
        value={language}
        onChange={(value) => {
          const next = languages.find((option) => option.value === value);
          if (next) void setLanguage(next.value);
        }}
      />
      <p className="text-xxs text-neutral-400">This browser only</p>
    </div>
  );
};

/**
 * Edge Mono gallery: every `src/components` component in every variant, the
 * foundations (closed palette, type, icons) and the rules for using them, on
 * a public route. These are the live components; add new ones here.
 */
export const EdgeMonoGallery = () => (
  <TooltipProvider delayDuration={400}>
    <div className="relative h-full overflow-y-auto bg-neutral-50 text-neutral-900">
      <div className="mx-auto flex max-w-[1440px] gap-8 px-6 py-10">
        <aside className="sticky top-10 hidden h-fit w-52 shrink-0 lg:block">
          <span className="inline-block border border-neutral-300 px-2 py-1 font-mono text-xxs uppercase tracking-wider text-neutral-500">
            components
          </span>
          <h1 className="mb-6 mt-4 font-display text-3xl font-normal leading-tight">
            Edge Mono
          </h1>
          <div className="mb-6 space-y-4">
            <ThemeSwitch />
            <LanguageSwitch />
          </div>
          <nav className="flex flex-col border-l border-neutral-200">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="-ml-px border-l border-transparent py-1.5 pl-3 text-sm text-neutral-500 transition-colors duration-ground hover:border-neutral-900 hover:text-neutral-900"
              >
                {label}
              </a>
            ))}
          </nav>
          <p className="mt-6 text-xs leading-5 text-neutral-400">
            These are the live components from{" "}
            <code className="font-mono">src/components</code>. Click a section
            to jump to it.
          </p>
        </aside>

        <main className="min-w-0 flex-1 space-y-8">
          <header className="space-y-2 lg:hidden">
            <h1 className="font-display text-3xl font-normal">Edge Mono</h1>
            <p className="text-sm text-neutral-500">components preview</p>
            <ThemeSwitch />
            <LanguageSwitch />
          </header>
          <FoundationsSection />
          <ShellSection />
          <ButtonsSection />
          <BadgesSection />
          <FormsSection />
          <ControlsSection />
          <TooltipSection />
          <OverlaysSection />
          <TablesSection />
          <FeedbackSection />
          <LayoutSection />
          <ChartsSection />
          <DashboardSection />
        </main>
      </div>
    </div>
  </TooltipProvider>
);
