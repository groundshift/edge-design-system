import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Buttons/Button";
import { FallbackDisplay } from "@/components/FallbackDisplay";
import type { IconEnum } from "@/components/Icon/viewModel";
import { Skeleton } from "@/components/Skeleton";
import { tw } from "@/utils/tw";

export type ChartCardEmpty = {
  icon?: IconEnum;
  title: string;
  description: string;
  action?: ReactNode;
};

type Props = {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
  loading?: boolean;
  /** Skeleton height while loading (px). */
  loadingHeight?: number;
  /** Truthy shows the error state; a string replaces the default message. */
  error?: boolean | string;
  /** Replaces the default error heading (e.g. a missing exchange rate). */
  errorTitle?: string;
  onRetry?: () => void;
  /** Shown instead of children when set. */
  empty?: ChartCardEmpty | null;
  children?: ReactNode;
  className?: string;
  bodyClassName?: string;
};

/**
 * Frame for a dashboard panel: title row, then exactly one of loading,
 * error (with Retry), empty (with a next step) or the content. Each card
 * loads and fails on its own, so one slow panel never blanks the page.
 */
export const ChartCard = ({
  title,
  subtitle,
  actions,
  loading = false,
  loadingHeight = 220,
  error,
  errorTitle,
  onRetry,
  empty,
  children,
  className,
  bodyClassName,
}: Props) => {
  const { t } = useTranslation();
  let body: ReactNode = children;
  if (loading) {
    body = (
      <div aria-busy className="space-y-3">
        <Skeleton className="h-3 w-1/3" />
        <div
          style={{ height: loadingHeight }}
          className="animate-pulse bg-neutral-100"
        />
      </div>
    );
  } else if (error) {
    body = (
      <div className="flex justify-center py-10">
        <FallbackDisplay
          icon="error"
          align="center"
          header={errorTitle ?? t("components.chart.loadFailed")}
          description={typeof error === "string" ? error : t("errors.ourSide")}
        >
          {onRetry && (
            <Button
              variant="outline"
              size="small"
              leftIcon="reset"
              onClick={onRetry}
            >
              {t("actions.retry")}
            </Button>
          )}
        </FallbackDisplay>
      </div>
    );
  } else if (empty) {
    body = (
      <div className="flex justify-center py-10">
        <FallbackDisplay
          icon={empty.icon}
          align="center"
          header={empty.title}
          description={empty.description}
        >
          {empty.action}
        </FallbackDisplay>
      </div>
    );
  }

  return (
    <section className={tw("border border-neutral-200 bg-white", className)}>
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-200 px-4 pb-3 pt-3.5">
        <div className="min-w-0 space-y-0.5">
          <h3 className="text-[15px] font-medium text-neutral-900">{title}</h3>
          {subtitle && <p className="text-xs text-neutral-500">{subtitle}</p>}
        </div>
        {actions && (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        )}
      </header>
      <div className={tw("p-4", bodyClassName)}>{body}</div>
    </section>
  );
};
