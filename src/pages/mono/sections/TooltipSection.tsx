import Icon from "@/components/Icon";
import { Button } from "@/components/Buttons/Button";
import { IconButton } from "@/components/Buttons/IconButton";
import { Tooltip } from "@/components/Tooltip";
import { Group, Section, Specimen } from "../components/Section";

const SIDES = ["top", "right", "bottom", "left"] as const;
const ALIGNS = ["start", "center", "end"] as const;

export const TooltipSection = () => (
  <Section
    id="tooltip"
    title="Tooltip"
    props="side · align · delayDuration · content"
  >
    <Group title="side" note="Hover each button">
      {SIDES.map((side) => (
        <Specimen key={side} label={`side="${side}"`}>
          <Tooltip content={`Tooltip on the ${side}`} side={side}>
            <Button variant="outline">{side}</Button>
          </Tooltip>
        </Specimen>
      ))}
    </Group>

    <Group title="align (side=bottom)">
      {ALIGNS.map((align) => (
        <Specimen key={align} label={`align="${align}"`}>
          <Tooltip content="Aligned tooltip text" side="bottom" align={align}>
            <Button variant="tertiary" className="w-40">
              {align}
            </Button>
          </Tooltip>
        </Specimen>
      ))}
    </Group>

    <Group title="content & trigger">
      <Specimen label="short · on IconButton">
        <Tooltip content="Edit">
          <IconButton icon="pencil" aria-label="Edit" />
        </Tooltip>
      </Specimen>
      <Specimen label="long (max-w-xs wraps)">
        <Tooltip content="Emissions are calculated daily from the readings your devices send. Late readings are added to the day they were measured.">
          <span className="flex items-center gap-1 text-sm text-neutral-700">
            How is this calculated?
            <Icon icon="info-toast" className="h-4 w-4 text-neutral-500" />
          </span>
        </Tooltip>
      </Specimen>
      <Specimen label="on truncated text">
        <Tooltip content="Chonburi Warehouse · Cold storage line 3 · Compressor B">
          <span className="block w-44 truncate text-sm text-neutral-700">
            Chonburi Warehouse · Cold storage line 3 · Compressor B
          </span>
        </Tooltip>
      </Specimen>
      <Specimen label="on disabled action (wrapped)">
        <Tooltip content="Remove the 3 assets on this site first">
          <span>
            <Button variant="danger" disabled>
              Delete site
            </Button>
          </span>
        </Tooltip>
      </Specimen>
      <Specimen label="delayDuration={0}">
        <Tooltip content="Instant" delayDuration={0}>
          <Button variant="ghost">No delay</Button>
        </Tooltip>
      </Specimen>
    </Group>
  </Section>
);
