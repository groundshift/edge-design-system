import { useTranslation } from "react-i18next";
import { Button } from "@/components/Buttons/Button";

type Props = {
  /** Rows shown so far. */
  shown: number;
  hasMore: boolean;
  loading?: boolean;
  onLoadMore: () => void;
};

/**
 * Cursor paging (the API returns `next_cursor`): there is no page count,
 * only "load the next page".
 */
export const Pagination = ({ shown, hasMore, loading, onLoadMore }: Props) => {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-between border-t border-neutral-200 px-2 py-3">
      <span className="text-xs text-neutral-500">
        {t("components.pagination.shown", { count: shown })}
      </span>
      {hasMore ? (
        <Button
          size="small"
          variant="outline"
          loading={loading}
          onClick={onLoadMore}
        >
          {t("components.pagination.loadMore")}
        </Button>
      ) : (
        <span className="text-xs text-neutral-400">
          {t("components.pagination.endOfList")}
        </span>
      )}
    </div>
  );
};
