import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useState, type ReactElement, type ReactNode } from "react";
import Icon from "@/components/Icon";
import { Kbd } from "@/components/Kbd";
import type { IconEnum } from "@/components/Icon/viewModel";
import { shortcutKeys } from "@/hooks/useKeyShortcut";
import { tw } from "@/utils/tw";

export type MenuItemDef =
  | { type: "separator" }
  | { type: "label"; label: string }
  | { type: "sub"; label: string; icon?: IconEnum; items: MenuItemDef[] }
  | {
      label: string;
      icon?: IconEnum;
      onSelect: () => void;
      /** Shows a check (e.g. the current org). */
      checked?: boolean;
      danger?: boolean;
      disabled?: boolean;
      /** Opens outside the app: shows an outward arrow. */
      external?: boolean;
      /** Key hint shown on the right, e.g. "2". */
      shortcut?: string;
      /** Custom marker before the label, used when there's no icon. */
      leading?: ReactNode;
      /** The label's language when it isn't the UI's (e.g. "ไทย"), so it gets its font. */
      lang?: string;
    };

type Props = {
  trigger: ReactElement;
  items: MenuItemDef[];
  /** Non-interactive block above the items (e.g. name + email). */
  header?: ReactNode;
  /** Quiet small line below the items (e.g. the app version); selectable. */
  footer?: { label: ReactNode; ariaLabel?: string; onSelect: () => void };
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  className?: string;
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Opens it from outside (e.g. a key shortcut); pair with onOpenChange. */
  open?: boolean;
};

const panelClassName =
  "z-[80] min-w-[220px] max-w-[320px] overflow-hidden border border-neutral-300 bg-white p-1 shadow-soft-lift outline-none data-[state=closed]:animate-fadeOutFast data-[state=open]:animate-fadeInFast";

const itemClassName =
  "flex h-8 w-full cursor-default select-none items-center gap-2 px-2 text-left text-sm text-neutral-600 outline-none data-[disabled]:pointer-events-none data-[disabled]:text-neutral-400 data-[highlighted]:bg-neutral-100 data-[highlighted]:text-neutral-900";

const renderItems = (items: MenuItemDef[]): ReactNode =>
  items.map((item, index) => {
    if ("type" in item && item.type === "separator") {
      return (
        <DropdownMenu.Separator
          key={`separator-${index}`}
          className="my-1 h-px bg-neutral-200"
        />
      );
    }

    if ("type" in item && item.type === "label") {
      return (
        <DropdownMenu.Label
          key={`label-${item.label}`}
          className="px-2 pb-1 pt-2 font-mono text-xxs font-medium uppercase tracking-wider text-neutral-400"
        >
          {item.label}
        </DropdownMenu.Label>
      );
    }

    if ("type" in item && item.type === "sub") {
      return (
        <DropdownMenu.Sub key={item.label}>
          <DropdownMenu.SubTrigger
            className={tw(
              itemClassName,
              "data-[state=open]:bg-neutral-100 data-[state=open]:text-neutral-900",
            )}
          >
            {item.icon && (
              <Icon icon={item.icon} className="h-4 w-4 shrink-0" />
            )}
            <span className="flex-1 truncate">{item.label}</span>
            <Icon
              icon="chevron-right"
              className="h-4 w-4 shrink-0 text-neutral-500"
            />
          </DropdownMenu.SubTrigger>
          <DropdownMenu.Portal>
            <DropdownMenu.SubContent
              className={panelClassName}
              sideOffset={4}
              alignOffset={-5}
            >
              {renderItems(item.items)}
            </DropdownMenu.SubContent>
          </DropdownMenu.Portal>
        </DropdownMenu.Sub>
      );
    }

    return (
      <DropdownMenu.Item
        key={item.label}
        disabled={item.disabled}
        onSelect={item.onSelect}
        className={tw(
          itemClassName,
          item.checked && "text-neutral-900",
          item.danger &&
            "text-error-700 data-[highlighted]:bg-error-50 data-[highlighted]:text-error-700",
        )}
      >
        {item.icon && <Icon icon={item.icon} className="h-4 w-4 shrink-0" />}
        {!item.icon && item.leading}
        <span className="flex-1 truncate" lang={item.lang}>
          {item.label}
        </span>
        {item.external && (
          <Icon
            icon="arrow-outward"
            aria-hidden
            className="h-3.5 w-3.5 shrink-0 text-neutral-400"
          />
        )}
        {item.checked && (
          <Icon icon="check" className="h-4 w-4 shrink-0 text-neutral-900" />
        )}
        {item.shortcut && <Kbd>{item.shortcut}</Kbd>}
      </DropdownMenu.Item>
    );
  });

type ActionItem = Extract<MenuItemDef, { onSelect: () => void }>;

const isActionItem = (item: MenuItemDef): item is ActionItem =>
  !("type" in item);

/**
 * Click-to-open menu (Radix DropdownMenu): keyboard navigation, submenus,
 * check / danger / external items, and item `shortcut`s that work while
 * the menu is open (the key selects the item and closes the menu).
 * Sibling of the right-click ContextMenu.
 */
export const Menu = ({
  trigger,
  items,
  header,
  footer,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  className,
  onOpenChange,
  open: openProp,
}: Props) => {
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const setOpen = (next: boolean) => {
    setOpenState(next);
    onOpenChange?.(next);
  };

  return (
    <DropdownMenu.Root open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side={side}
          align={align}
          sideOffset={sideOffset}
          className={tw(panelClassName, className)}
          onKeyDown={(event) => {
            if (event.metaKey || event.ctrlKey || event.altKey) return;
            const shortcutItems = items.filter(
              (i): i is ActionItem =>
                isActionItem(i) && !i.disabled && !!i.shortcut,
            );
            const item = shortcutKeys(event)
              .map((key) =>
                shortcutItems.find((i) => i.shortcut!.toLowerCase() === key),
              )
              .find(Boolean);
            if (!item) return;
            event.preventDefault();
            // Keep the key from also reaching handlers around the menu.
            event.stopPropagation();
            setOpen(false);
            item.onSelect();
          }}
        >
          {header && <div className="px-2 pb-2 pt-1.5">{header}</div>}
          {header && (
            <DropdownMenu.Separator className="my-1 h-px bg-neutral-200" />
          )}
          {renderItems(items)}
          {footer && (
            <>
              <DropdownMenu.Separator className="my-1 h-px bg-neutral-200" />
              <DropdownMenu.Item
                aria-label={footer.ariaLabel}
                onSelect={footer.onSelect}
                className="flex w-full cursor-default select-none items-center gap-2 px-2 py-1 font-mono text-[11px] text-neutral-400 outline-none data-[highlighted]:bg-neutral-100 data-[highlighted]:text-neutral-600"
              >
                {footer.label}
              </DropdownMenu.Item>
            </>
          )}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
