import Icon from "@/components/Icon";

/** Form-level error from the API (field errors stay under their inputs). */
export const FormError = ({ message }: { message: string }) => (
  <div
    role="alert"
    className="flex items-start gap-2 border border-error-200 bg-error-50 p-3 text-xs text-error-700"
  >
    <Icon icon="error" className="mt-px h-4 w-4 shrink-0" />
    <span>{message}</span>
  </div>
);
