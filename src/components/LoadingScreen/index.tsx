import { useTranslation } from "react-i18next";
import { Logo } from "@/components/Logo";
import { Spinner } from "@/components/Spinner";
import { tw } from "@/utils/tw";

type Props = {
  /** Dim overlay on top of the page instead of a white screen. */
  silhouette?: boolean;
};

/** Full-screen loading state: pulsing logo mark + spinner. */
const LoadingScreen = ({ silhouette }: Props) => {
  const { t } = useTranslation();
  return (
    <div
      role="status"
      aria-label={t("a11y.loading")}
      className={tw(
        "fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-3",
        silhouette ? "bg-scrim/30" : "bg-white",
      )}
    >
      <Logo variant="mark" alt="" className="h-10 w-10 animate-pulse" />
      <span className="text-neutral-900">
        <Spinner size={20} />
      </span>
    </div>
  );
};

export default LoadingScreen;
