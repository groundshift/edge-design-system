import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";

export const SquareIcon = ({ icon }: { icon: IconEnum }) => (
  <div className="flex h-10 w-10 items-center justify-center border border-neutral-200 bg-white p-2 text-neutral-700">
    <Icon icon={icon} />
  </div>
);
