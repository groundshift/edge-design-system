import { Button } from "@/components/Buttons/Button";
import { IconButton } from "@/components/Buttons/IconButton";
import type { IconEnum } from "@/components/Icon/viewModel";
import { Group, Section, Specimen } from "../components/Section";

const VARIANTS = ["primary", "tertiary", "outline", "danger", "ghost"] as const;
const SIZES = ["large", "normal", "small"] as const;
const ICONS: { name: string; left?: IconEnum; right?: IconEnum }[] = [
  { name: "text" },
  { name: "leftIcon", left: "add" },
  { name: "rightIcon", right: "arrow-forward" },
  { name: "both icons", left: "calendar", right: "unfold-more" },
];

const ICON_BUTTONS: IconEnum[] = [
  "add",
  "pencil",
  "delete",
  "copy",
  "settings",
  "close",
  "more-horiz",
];

export const ButtonsSection = () => (
  <Section
    id="buttons"
    title="Button · IconButton"
    props="variant × size × leftIcon/rightIcon · disabled · loading · className"
  >
    {VARIANTS.map((variant) => (
      <Group key={variant} title={`variant="${variant}"`}>
        <div className="w-full space-y-4">
          {SIZES.map((size) => (
            <div key={size} className="flex flex-wrap items-end gap-6">
              {ICONS.map((icon) => (
                <Specimen key={icon.name} label={`size=${size} · ${icon.name}`}>
                  <Button
                    variant={variant}
                    size={size}
                    leftIcon={icon.left}
                    rightIcon={icon.right}
                  >
                    {variant === "danger" ? "Delete site" : "Create plan"}
                  </Button>
                </Specimen>
              ))}
            </div>
          ))}
        </div>
      </Group>
    ))}

    <Group title="States (every variant)">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-3">
          <Specimen label={`${variant} · disabled`}>
            <Button variant={variant} disabled leftIcon="add">
              Disabled
            </Button>
          </Specimen>
          <Specimen label={`${variant} · loading`}>
            <Button variant={variant} loading>
              Saving
            </Button>
          </Specimen>
          <Specimen label={`${variant} · loading large`}>
            <Button variant={variant} size="large" loading>
              Saving
            </Button>
          </Specimen>
        </div>
      ))}
    </Group>

    <Group
      title="Full width"
      className="w-full max-w-sm flex-col flex-nowrap items-stretch"
    >
      <Specimen
        label='className="w-full" · large primary'
        className="items-stretch"
      >
        <Button size="large" className="w-full">
          Approve recommended action
        </Button>
      </Specimen>
      <Specimen label='className="w-full" · outline' className="items-stretch">
        <Button variant="outline" className="w-full">
          Cancel
        </Button>
      </Specimen>
    </Group>

    <Group
      title="IconButton"
      note="Single size (28px); hover a button to see its state"
    >
      {ICON_BUTTONS.map((icon) => (
        <Specimen key={icon} label={`icon="${icon}"`}>
          <IconButton icon={icon} aria-label={icon} />
        </Specimen>
      ))}
      <Specimen label="disabled">
        <IconButton icon="delete" disabled aria-label="delete" />
      </Specimen>
      <Specimen label="bordered (className)">
        <IconButton
          icon="add"
          className="ring-1 ring-inset ring-neutral-300"
          aria-label="add"
        />
      </Specimen>
      <Specimen label="ink (className)">
        <IconButton
          icon="arrow-forward"
          className="bg-neutral-900 text-white hover:bg-neutral-800 hover:text-white"
          aria-label="send"
        />
      </Specimen>
    </Group>
  </Section>
);
