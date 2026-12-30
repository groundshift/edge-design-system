import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "@/components/Buttons/IconButton";
import { OptionBox } from "@/components/Forms/OptionBox";
import { Skeleton } from "@/components/Skeleton";

export type SitePickerSite = {
  id: string;
  name: string;
  /** The site's description, one line under the name in the list. */
  description?: string;
  /** A badge beside the name in the list (e.g. the site type), already rendered by the caller. */
  badge?: ReactNode;
};

type Props = {
  /** The chosen sites, shown as chips with a remove button. */
  value: { id: string; name: string }[];
  /** Every site that can be chosen; the chosen ones show a check in the list. */
  options: SitePickerSite[];
  onAdd: (site: SitePickerSite) => void;
  /** `via` says where it came from: a chip's remove button, or unticking in the list. */
  onRemove: (site: { id: string; name: string }, via: "chip" | "list") => void;
  loading?: boolean;
  disabled?: boolean;
  /** Without it the picker is read-only: just the chips. */
  readOnly?: boolean;
  label?: string;
  /** Shown beside nothing chosen yet (e.g. "Not in any site"). */
  emptyLabel?: string;
};

/**
 * Pick sites with a searchable "Add a site" list of every site (a check at
 * the end of the chosen ones) and the chosen sites as chips below it, so the
 * field never moves and its list always opens the same way. Clicking a site toggles it and the
 * list stays open until the user leaves it. Controlled: the caller decides
 * when an add or a remove is saved, so it serves a detail panel (saves at
 * once) and a form (keeps a local list).
 */
export const SitePicker = ({
  value,
  options,
  onAdd,
  onRemove,
  loading,
  disabled,
  readOnly,
  label,
  emptyLabel,
}: Props) => {
  const { t } = useTranslation();
  const chosen = new Set(value.map((s) => s.id));

  return (
    <div className="space-y-2">
      {label && (
        <span className="block text-xs font-medium text-neutral-700">
          {label}
        </span>
      )}
      {!readOnly &&
        (loading ? (
          <Skeleton className="h-8 w-full" />
        ) : options.length > 0 ? (
          <OptionBox<SitePickerSite>
            options={options}
            placeholder={t("sitePicker.add")}
            searchPlaceholder={t("sitePicker.search")}
            enableSearch
            disabled={disabled}
            keepOpenOnSelect
            isOptionSelected={(site) => chosen.has(site.id)}
            onSelect={(site) =>
              chosen.has(site.id) ? onRemove(site, "list") : onAdd(site)
            }
            getOptionLabel={(site) => site.name}
            getOptionValue={(site) => site.id}
            getOptionDescription={(site) => site.description}
            getOptionBadge={(site) => site.badge}
            className={{
              content: "min-w-[280px]",
              list: "max-h-[220px]",
              descriptionLine: "truncate",
            }}
          />
        ) : (
          <p className="text-xs text-neutral-500">{t("sitePicker.noSites")}</p>
        ))}
      {value.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5">
          {value.map((site) => (
            <li
              key={site.id}
              className="flex items-center gap-0.5 border border-neutral-300 bg-neutral-100 pl-2 text-xs text-neutral-700"
            >
              <span className="max-w-[180px] truncate py-0.5">{site.name}</span>
              {!readOnly && (
                <IconButton
                  icon="close"
                  className="h-6 w-6"
                  disabled={disabled}
                  aria-label={t("sitePicker.remove", { name: site.name })}
                  onClick={() => onRemove(site, "chip")}
                />
              )}
            </li>
          ))}
        </ul>
      ) : (
        emptyLabel &&
        !loading && <p className="text-sm text-neutral-500">{emptyLabel}</p>
      )}
    </div>
  );
};
