import { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { DayPicker } from "react-day-picker";
import type { Matcher } from "react-day-picker";
import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { dateFnsLocale, formatDate } from "@/i18n/format";
import { tw } from "@/utils/tw";

type Props = {
  icon?: IconEnum;
  value: Date | null;
  onChange: (date: Date | null) => void;
  placeholder: string;
  disabled?: Matcher | Matcher[];
};

export const DatePicker = ({
  icon,
  value,
  onChange,
  placeholder,
  disabled,
}: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <div className="flex h-7 w-fit cursor-pointer select-none items-center gap-2 py-1 pl-1.5 pr-2 text-neutral-900 ring-1 ring-neutral-300 transition-all duration-ground hover:bg-neutral-100">
          {icon && (
            <span className="text-neutral-500">
              <Icon icon={icon} className="h-4 w-4" />
            </span>
          )}
          <span
            className={tw(
              "text-xs",
              value ? "font-medium text-neutral-900" : "text-neutral-500",
            )}
          >
            {value ? formatDate(value, "dateField") : placeholder}
          </span>
        </div>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={4}
          className="z-[80] w-fit overflow-hidden border border-neutral-300 bg-white p-2 shadow-xl"
        >
          <DayPicker
            locale={dateFnsLocale()}
            mode="single"
            selected={value ?? undefined}
            onSelect={(date) => {
              onChange(date ?? null);
              setOpen(false);
            }}
            disabled={disabled}
            components={{
              Chevron: ({ className, orientation }) => (
                <Icon
                  icon="chevron-right"
                  className={tw(
                    "h-4 w-4",
                    orientation === "left" && "rotate-180",
                    className,
                  )}
                />
              ),
            }}
            classNames={{
              root: "text-neutral-900",
              months: "relative flex",
              month: "space-y-2",
              month_caption: "flex h-8 items-center justify-center",
              caption_label: "text-sm font-medium text-neutral-900",
              nav: "absolute inset-x-0 top-0 flex h-8 items-center justify-between px-1",
              button_previous:
                "flex h-7 w-7 items-center justify-center text-neutral-500 hover:bg-neutral-100",
              button_next:
                "flex h-7 w-7 items-center justify-center text-neutral-500 hover:bg-neutral-100",
              month_grid: "mt-2 w-full border-collapse",
              weekdays: "flex",
              weekday: "h-8 w-8 text-xs font-medium text-neutral-500",
              weeks: "",
              week: "flex w-full",
              day: "h-8 w-8 p-0 text-center text-sm",
              day_button:
                "flex h-8 w-8 items-center justify-center text-neutral-700 hover:bg-neutral-100",
              selected:
                "[&>button]:bg-neutral-900 [&>button]:text-white [&>button]:hover:bg-neutral-900",
              today:
                "[&>button]:font-semibold [&>button]:text-neutral-900 [&>button]:underline",
              outside: "text-neutral-400",
              disabled: "text-neutral-300 [&>button]:hover:bg-transparent",
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
