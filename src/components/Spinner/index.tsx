import CircularProgress from "@mui/material/CircularProgress";
import { useTranslation } from "react-i18next";
import { tw } from "@/utils/tw";

type Props = {
  className?: string;
  /** Diameter in px. */
  size?: number;
};

/**
 * MUI CircularProgress, as in the main app — the only MUI component the
 * console uses. Color follows the parent's `text-*` (color="inherit").
 * A ring is intentionally round; the zero-radius rule doesn't apply to it.
 */
export const Spinner = ({ className, size = 16 }: Props) => {
  const { t } = useTranslation();
  return (
    <span
      role="status"
      aria-label={t("a11y.loading")}
      className={tw("inline-flex", className)}
    >
      <CircularProgress color="inherit" size={size} />
    </span>
  );
};
