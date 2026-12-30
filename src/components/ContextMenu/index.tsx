import {
  Root,
  Trigger,
  Portal,
  Content,
  Separator,
  Sub,
  SubTrigger,
  SubContent,
  Item as MenuItem,
  Label,
} from "@radix-ui/react-context-menu";
import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { tw } from "@/utils/tw";

export type ContextMenuItemDef =
  | { type: "separator" }
  /** A heading or note that isn't clickable (same look as `Menu`'s label). */
  | { type: "label"; label: string }
  | { type: "sub"; label: string; icon?: IconEnum; items: ContextMenuItemDef[] }
  | {
      label: string;
      icon?: IconEnum;
      onClick: () => void;
      disabled?: boolean;
      danger?: boolean;
      /** Custom marker before the label, used when there's no icon. */
      leading?: ReactNode;
    };

const panelClassName =
  "z-[80] min-w-[200px] overflow-hidden border border-neutral-300 bg-white p-1 shadow-xl outline-none";

const itemClassName =
  "flex h-8 w-full cursor-default items-center gap-2 px-2 text-left text-sm text-neutral-600 outline-none data-[disabled]:pointer-events-none data-[disabled]:text-neutral-400 data-[highlighted]:bg-neutral-100 data-[highlighted]:text-neutral-900";

const renderItems = (items: ContextMenuItemDef[]) =>
  items.map((item, index) => {
    if ("type" in item && item.type === "separator") {
      return (
        <Separator
          key={`separator-${index}`}
          className="my-1 h-px bg-neutral-100"
        />
      );
    }

    if ("type" in item && item.type === "label") {
      return (
        <Label
          key={`label-${item.label}`}
          className="px-2 pb-1 pt-2 font-mono text-xxs font-medium uppercase tracking-wider text-neutral-400"
        >
          {item.label}
        </Label>
      );
    }

    if ("type" in item && item.type === "sub") {
      return (
        <Sub key={item.label}>
          <SubTrigger className={itemClassName}>
            {item.icon && (
              <Icon icon={item.icon} className="h-4 w-4 shrink-0" />
            )}
            <span className="flex-1">{item.label}</span>
            <Icon
              icon="arrow-right-alt"
              className="h-5 w-5 shrink-0 text-neutral-500"
            />
          </SubTrigger>
          <Portal>
            <SubContent className={panelClassName} alignOffset={-4}>
              {renderItems(item.items)}
            </SubContent>
          </Portal>
        </Sub>
      );
    }

    return (
      <MenuItem
        key={item.label}
        disabled={item.disabled}
        onSelect={item.onClick}
        className={tw(
          itemClassName,
          item.danger &&
            "text-error-700 data-[highlighted]:bg-error-50 data-[highlighted]:text-error-700",
        )}
      >
        {item.icon ? (
          <Icon icon={item.icon} className="h-4 w-4 shrink-0" />
        ) : (
          item.leading
        )}
        <span className="flex-1">{item.label}</span>
      </MenuItem>
    );
  });

type Props = {
  trigger: ReactNode;
  items: ContextMenuItemDef[];
};

export const ContextMenu = ({ trigger, items }: Props) => (
  <Root>
    <Trigger asChild>{trigger}</Trigger>
    <Portal>
      <Content className={panelClassName}>{renderItems(items)}</Content>
    </Portal>
  </Root>
);
