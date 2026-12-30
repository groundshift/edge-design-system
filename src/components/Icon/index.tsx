import { useViewModel, type IconEnum } from "./viewModel";

type IconProps = {
  icon: IconEnum;
} & React.SVGProps<SVGSVGElement>;

const Icon = ({ icon, ...props }: IconProps) => {
  const { Icon } = useViewModel(icon);
  return <Icon {...props} />;
};

export default Icon;
