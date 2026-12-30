import { toast } from "sonner";
import { Button } from "@/components/Buttons/Button";
import Icon from "@/components/Icon";

interface ToastProps {
  title: string;
  description?: string;
  type: "success" | "error" | "warning" | "info";
  duration?: number;
  /** One button on the right (e.g. Undo); clicking it also closes the toast. */
  action?: { label: string; onClick: () => void };
}

const ICON = {
  success: { icon: "success-toast", className: "text-success-700" },
  error: { icon: "cancel-toast", className: "text-error-700" },
  warning: { icon: "warn-toast", className: "text-warning-700" },
  info: { icon: "info-toast", className: "text-neutral-600" },
} as const;

let nextId = 0;

export const Toast = ({
  title,
  description,
  type = "success",
  duration = 4000,
  action,
}: ToastProps) => {
  const { icon, className } = ICON[type];
  // Our own id, so the action button can close this toast.
  const id = `gs-toast-${++nextId}`;

  return toast(
    <div className="w-full cursor-default" key={title}>
      <div className="grid w-full grid-cols-[auto,1fr,auto] gap-x-2">
        <span className={`flex items-center ${className}`}>
          <Icon icon={icon} className="h-5 w-5" />
        </span>
        <p className="flex items-center text-sm font-semibold text-neutral-900">
          {title}
        </p>
        {action && (
          <Button
            variant="ghost"
            size="small"
            className="row-span-2 self-center justify-self-end"
            onClick={() => {
              action.onClick();
              toast.dismiss(id);
            }}
          >
            {action.label}
          </Button>
        )}
        {description && (
          <p className="col-start-2 w-full text-xs font-normal text-neutral-500">
            {description}
          </p>
        )}
      </div>
    </div>,
    { id, duration, position: "bottom-right" },
  );
};
