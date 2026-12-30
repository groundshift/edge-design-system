import { lazy, Suspense, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/Tooltip";
import { ThemeProvider } from "@/theme/ThemeProvider";
import { useTheme } from "@/theme/useTheme";
import { ClassicPage } from "@/pages/classic";
import { HomePage } from "@/pages/home";
import { SiteHeader } from "@/site/SiteHeader";

// Its own chunk: icons, flags and charts are large.
const EdgeMonoGallery = lazy(() =>
  import("@/pages/mono").then((m) => ({ default: m.EdgeMonoGallery })),
);

const ThemedToaster = () => {
  const { resolved } = useTheme();
  return (
    <Toaster
      theme={resolved}
      className="!font-sans"
      toastOptions={{
        classNames: {
          toast:
            "!border !border-neutral-200 !bg-white !text-neutral-900 !shadow-lg",
          content: "!min-w-0 !flex-1",
        },
      }}
    />
  );
};

/** Opens a page at its top, or at the #section in the link. */
const ScrollToHash = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else document.getElementById("page")?.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export const App = () => {
  // Re-renders on a language change, so dates and numbers follow it.
  useTranslation();
  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={400}>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ScrollToHash />
          <ThemedToaster />
          <div className="flex h-screen flex-col bg-white text-neutral-900">
            <SiteHeader />
            <div id="page" className="relative min-h-0 flex-1 overflow-y-auto">
              <Suspense fallback={null}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/mono" element={<EdgeMonoGallery />} />
                  <Route path="/classic" element={<ClassicPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </div>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  );
};
