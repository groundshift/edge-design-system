import { tw } from "@/utils/tw";
import type { ReactNode } from "react";

type Props = {
  label: string;
  description?: string;
  children: ReactNode;
  formWidth?: string;
};

const FormRow = ({
  label,
  description,
  children,
  formWidth = "w-64",
}: Props) => (
  <li className="flex items-center justify-between gap-4 p-4">
    <div className={tw("select-none", description ? "space-y-1" : undefined)}>
      <label className="text-xs font-medium text-neutral-700">{label}</label>
      {description && (
        <p className="text-[11px] text-neutral-500">{description}</p>
      )}
    </div>
    <div className={formWidth}>{children}</div>
  </li>
);

export default FormRow;
