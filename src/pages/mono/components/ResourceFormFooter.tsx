import { Button } from "@/components/Buttons/Button";
import { DialogFooter } from "@/components/Dialog";
import { Kbd } from "@/components/Kbd";
import { Toggle } from "@/components/Toggle";
import { MOD_KEY_LABEL } from "@/utils/platform";

type Props = {
  isEdit: boolean;
  submitLabel: string;
  saving: boolean;
  onCancel: () => void;
  createMore: boolean;
  onCreateMoreChange: (next: boolean) => void;
};

/**
 * Footer for the resource form dialogs: "Create more" on the left (create
 * mode only), Cancel and the submit button (with its ⌘/Ctrl ↵ hint) on the
 * right.
 */
export const ResourceFormFooter = ({
  isEdit,
  submitLabel,
  saving,
  onCancel,
  createMore,
  onCreateMoreChange,
}: Props) => {
  return (
    <DialogFooter className="justify-between">
      {isEdit ? (
        <span />
      ) : (
        <label className="flex cursor-pointer select-none items-center gap-2 text-sm text-neutral-700">
          <Toggle checked={createMore} onChange={onCreateMoreChange} />
          Create more
        </label>
      )}
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          {submitLabel}
          <Kbd variant="inverse" className="ml-1">
            {MOD_KEY_LABEL} ↵
          </Kbd>
        </Button>
      </div>
    </DialogFooter>
  );
};
