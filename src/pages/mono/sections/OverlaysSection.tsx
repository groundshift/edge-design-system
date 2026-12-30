import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { BaseDialog } from "@/components/BaseDialog";
import {
  DialogFooter as RootDialogFooter,
  DialogHeader as RootDialogHeader,
} from "@/components/Dialog";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { SidePanel } from "@/components/SidePanel";
import { ContextMenu, type ContextMenuItemDef } from "@/components/ContextMenu";
import { Button } from "@/components/Buttons/Button";
import { IconButton } from "@/components/Buttons/IconButton";
import { InputField } from "@/components/Forms/InputField";
import { TextArea } from "@/components/Forms/TextArea";
import { BaseBadge } from "@/components/BaseBadge";
import { InfoCard, InfoRow } from "@/components/InfoCard";
import { Toast } from "@/components/Toast";
import { ResourceFormFooter } from "../components/ResourceFormFooter";
import { Group, Section, Specimen } from "../components/Section";

/** Button that opens its own overlay; keeps each specimen independent. */
const Launcher = ({
  label,
  variant = "outline",
  children,
}: {
  label: string;
  variant?: "primary" | "outline" | "danger" | "tertiary";
  children: (open: boolean, close: () => void) => ReactNode;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        {label}
      </Button>
      {children(open, () => setOpen(false))}
    </>
  );
};

const DialogHeader = ({
  title,
  onClose,
}: {
  title: string;
  onClose?: () => void;
}) => (
  <div className="flex items-start justify-between gap-4">
    <h2 className="text-lg font-medium text-neutral-900">{title}</h2>
    {onClose && (
      <IconButton icon="close" onClick={onClose} aria-label="Close" />
    )}
  </div>
);

const DialogFooter = ({
  onClose,
  cta = "Save",
}: {
  onClose: () => void;
  cta?: string;
}) => (
  <RootDialogFooter>
    <Button variant="outline" onClick={onClose}>
      Cancel
    </Button>
    <Button onClick={onClose}>{cta}</Button>
  </RootDialogFooter>
);

const done = (title: string) => () => Toast({ title, type: "info" });

const CreateMoreDemo = () => {
  const [open, setOpen] = useState(false);
  const [createMore, setCreateMore] = useState(true);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Create site…
      </Button>
      <BaseDialog isOpen={open} onClose={close} className="max-w-[520px]">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            Toast({ title: "Created (demo)", type: "success" });
            if (!createMore) close();
          }}
        >
          <RootDialogHeader
            title="Create site"
            description="A place your organization operates."
            onClose={close}
          />
          <InputField label="Name" placeholder="e.g. Rayong Plant" autoFocus />
          <ResourceFormFooter
            isEdit={false}
            submitLabel="Create site"
            saving={false}
            onCancel={close}
            createMore={createMore}
            onCreateMoreChange={setCreateMore}
          />
        </form>
      </BaseDialog>
    </>
  );
};

const MENU: ContextMenuItemDef[] = [
  { type: "label", label: "Created 2026-11-19" },
  { label: "Open", icon: "arrow-forward", onClick: done("Open") },
  { label: "Rename", icon: "rename", onClick: done("Rename") },
  { label: "Duplicate", icon: "copy", onClick: done("Duplicate") },
  {
    type: "sub",
    label: "Move to",
    icon: "move-to",
    items: [
      {
        label: "Bangkok HQ",
        icon: "office",
        onClick: done("Moved to Bangkok HQ"),
      },
      {
        label: "Rayong Plant",
        icon: "factory",
        onClick: done("Moved to Rayong Plant"),
      },
      {
        type: "sub",
        label: "Archive",
        icon: "archived",
        items: [
          { label: "2025", onClick: done("Archived to 2025") },
          { label: "2026", onClick: done("Archived to 2026") },
        ],
      },
    ],
  },
  {
    type: "sub",
    label: "Status (leading)",
    items: ["To do", "Doing", "Done"].map((label, step) => ({
      label,
      leading: (
        <span
          className={`h-3 w-3 shrink-0 border border-neutral-500 ${step === 2 ? "bg-neutral-900" : step === 1 ? "bg-neutral-400" : ""}`}
        />
      ),
      disabled: step === 1,
      onClick: done(`Status: ${label}`),
    })),
  },
  {
    label: "Export (coming soon)",
    icon: "upload-file",
    onClick: () => {},
    disabled: true,
  },
  { type: "separator" },
  { label: "Delete", icon: "delete", onClick: done("Delete"), danger: true },
];

// Radix `Trigger asChild` passes its onContextMenu, data-state and ref down,
// so the target must forward them to the DOM node.
const MenuTarget = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ children, ...props }, ref) => (
    <div
      ref={ref}
      {...props}
      className="flex h-24 w-64 select-none items-center justify-center border border-dashed border-neutral-300 bg-neutral-50 text-xs text-neutral-500 data-[state=open]:border-neutral-900 data-[state=open]:text-neutral-900"
    >
      {children}
    </div>
  ),
);
MenuTarget.displayName = "MenuTarget";

export const OverlaysSection = () => (
  <Section
    id="overlays"
    title="BaseDialog · ConfirmDialog · SidePanel · ContextMenu"
    props="isOpen · onClose · className (width) · nested · danger · confirmText · consequences · loading"
  >
    <Group title="BaseDialog" note="Esc, the overlay or Cancel closes it">
      <Specimen label='className="max-w-[400px]" · small'>
        <Launcher label="Small">
          {(open, close) => (
            <BaseDialog isOpen={open} onClose={close} className="max-w-[400px]">
              <DialogHeader title="Rename site" onClose={close} />
              <InputField defaultValue="Rayong Plant" autoFocus />
              <DialogFooter onClose={close} cta="Rename" />
            </BaseDialog>
          )}
        </Launcher>
      </Specimen>
      <Specimen label="default (600px) · form">
        <Launcher label="Medium + form">
          {(open, close) => (
            <BaseDialog isOpen={open} onClose={close}>
              <DialogHeader title="Create site" onClose={close} />
              <div className="space-y-3">
                <InputField label="Site name" placeholder="e.g. Rayong Plant" />
                <InputField label="Address" placeholder="Street, city" />
                <TextArea label="Notes" placeholder="Optional" rows={3} />
              </div>
              <DialogFooter onClose={close} cta="Create site" />
            </BaseDialog>
          )}
        </Launcher>
      </Specimen>
      <Specimen label='className="max-w-[880px]" · large'>
        <Launcher label="Large">
          {(open, close) => (
            <BaseDialog isOpen={open} onClose={close} className="max-w-[880px]">
              <DialogHeader title="Plan details" onClose={close} />
              <div className="grid grid-cols-2 gap-4">
                <InfoCard title="Overview">
                  <dl>
                    <InfoRow label="Status">
                      <BaseBadge variant="success" text="Deployed" />
                    </InfoRow>
                    <InfoRow label="Savings">
                      <span className="font-mono">฿ 1,284,500</span>
                    </InfoRow>
                    <InfoRow label="Owner">Ops team</InfoRow>
                  </dl>
                </InfoCard>
                <InfoCard title="Impact">
                  <dl>
                    <InfoRow label="Cost">
                      <span className="font-mono text-success-700">−12.4%</span>
                    </InfoRow>
                    <InfoRow label="Emissions">
                      <span className="font-mono text-success-700">−8.1%</span>
                    </InfoRow>
                    <InfoRow label="Payback">
                      <span className="font-mono">14 months</span>
                    </InfoRow>
                  </dl>
                </InfoCard>
              </div>
              <DialogFooter onClose={close} cta="Done" />
            </BaseDialog>
          )}
        </Launcher>
      </Specimen>
      <Specimen label="no header / no close X">
        <Launcher label="Bare">
          {(open, close) => (
            <BaseDialog isOpen={open} onClose={close} className="max-w-[420px]">
              <p className="text-sm text-neutral-700">
                Your report is being generated. We&apos;ll email you when
                it&apos;s ready.
              </p>
              <RootDialogFooter>
                <Button onClick={close}>Got it</Button>
              </RootDialogFooter>
            </BaseDialog>
          )}
        </Launcher>
      </Specimen>
      <Specimen label="scrolling body">
        <Launcher label="Long content">
          {(open, close) => (
            <BaseDialog isOpen={open} onClose={close}>
              <DialogHeader title="Terms of the savings plan" onClose={close} />
              <div className="max-h-[50vh] space-y-3 overflow-y-auto pr-2 text-sm text-neutral-700">
                {Array.from({ length: 14 }, (_, i) => (
                  <p key={i}>
                    {i + 1}. Savings are measured against the baseline period
                    agreed at deployment and reported monthly. Adjustments for
                    weather and production volume are applied before comparison.
                  </p>
                ))}
              </div>
              <DialogFooter onClose={close} cta="Accept" />
            </BaseDialog>
          )}
        </Launcher>
      </Specimen>
      <Specimen label="nested">
        <Launcher label="Nested dialog">
          {(open, close) => (
            <BaseDialog isOpen={open} onClose={close} className="max-w-[520px]">
              <DialogHeader title="Edit asset" onClose={close} />
              <InputField label="Asset name" defaultValue="Boiler 2" />
              <RootDialogFooter className="justify-between">
                <Launcher label="Delete asset…" variant="danger">
                  {(inner, closeInner) => (
                    <BaseDialog
                      isOpen={inner}
                      onClose={closeInner}
                      nested
                      className="max-w-[400px]"
                    >
                      <DialogHeader title='Delete "Boiler 2"?' />
                      <p className="text-sm text-neutral-500">
                        This can&apos;t be undone.
                      </p>
                      <RootDialogFooter>
                        <Button variant="outline" onClick={closeInner}>
                          Cancel
                        </Button>
                        <Button variant="danger" onClick={closeInner}>
                          Delete
                        </Button>
                      </RootDialogFooter>
                    </BaseDialog>
                  )}
                </Launcher>
                <Button onClick={close}>Save</Button>
              </RootDialogFooter>
            </BaseDialog>
          )}
        </Launcher>
      </Specimen>
    </Group>

    <Group
      title="DialogHeader + DialogFooter"
      note="The anatomy every form dialog uses"
    >
      <Specimen label="title · description · close · footer">
        <Launcher label="Form dialog anatomy">
          {(open, close) => (
            <BaseDialog isOpen={open} onClose={close} className="max-w-[480px]">
              <RootDialogHeader
                title="Create site"
                description="A place your organization operates."
                onClose={close}
              />
              <div className="space-y-3">
                <InputField label="Name" placeholder="e.g. Rayong Plant" />
                <TextArea label="Description" placeholder="Optional" rows={3} />
              </div>
              <RootDialogFooter>
                <Button variant="outline" onClick={close}>
                  Cancel
                </Button>
                <Button onClick={close}>Create site</Button>
              </RootDialogFooter>
            </BaseDialog>
          )}
        </Launcher>
      </Specimen>
    </Group>

    <Group
      title="Form dialog with Create more"
      note="Resources' footer: toggle on the left, ⌘/Ctrl ↵ hint on the submit button"
    >
      <Specimen label="ResourceFormFooter · create mode">
        <CreateMoreDemo />
      </Specimen>
    </Group>

    <Group title="ConfirmDialog">
      <Specimen label="plain confirm">
        <Launcher label="Deploy plan" variant="primary">
          {(open, close) => (
            <ConfirmDialog
              isOpen={open}
              onClose={close}
              onConfirm={close}
              title="Deploy this plan?"
              description="The 6 actions in this plan will be assigned to their owners."
              confirmLabel="Deploy"
            />
          )}
        </Launcher>
      </Specimen>
      <Specimen label="danger + consequences">
        <Launcher label="Archive plan" variant="danger">
          {(open, close) => (
            <ConfirmDialog
              isOpen={open}
              onClose={close}
              onConfirm={close}
              title="Archive Q3 savings plan?"
              consequences={[
                "Its 6 actions stop tracking savings.",
                "It disappears from the dashboard.",
                "You can restore it from Cabinet.",
              ]}
              confirmLabel="Archive"
              danger
            />
          )}
        </Launcher>
      </Specimen>
      <Specimen label='confirmText="Rayong Plant"'>
        <Launcher label="Delete site (type to confirm)" variant="danger">
          {(open, close) => (
            <ConfirmDialog
              isOpen={open}
              onClose={close}
              onConfirm={close}
              title="Delete Rayong Plant?"
              description="Its assets, departments and history are deleted for good."
              confirmLabel="Delete site"
              confirmText="Rayong Plant"
              danger
            />
          )}
        </Launcher>
      </Specimen>
      <Specimen label="loading">
        <Launcher label="Loading state">
          {(open, close) => (
            <ConfirmDialog
              isOpen={open}
              onClose={close}
              onConfirm={() => {}}
              title="Saving changes…"
              description="The confirm button shows a spinner and is disabled while the request runs."
              confirmLabel="Save"
              loading
            />
          )}
        </Launcher>
      </Specimen>
    </Group>

    <Group title="SidePanel">
      <Specimen label="default (640px) · detail + footer">
        <Launcher label="Open panel">
          {(open, close) => (
            <SidePanel isOpen={open} onClose={close} title="Action details">
              <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl text-neutral-900">
                    Replace steam trap
                  </h2>
                  <BaseBadge variant="warning" text="Needs input" />
                </div>
                <IconButton icon="close" onClick={close} aria-label="Close" />
              </div>
              <div className="flex-1 space-y-4 p-6">
                <InfoCard title="Impact">
                  <dl>
                    <InfoRow label="Cost saving">
                      <span className="font-mono">฿ 214,000 / yr</span>
                    </InfoRow>
                    <InfoRow label="Emission saving">
                      <span className="font-mono">38.2 tCO₂e / yr</span>
                    </InfoRow>
                  </dl>
                </InfoCard>
                <TextArea
                  label="Comment"
                  placeholder="Add context for the approver"
                />
              </div>
              <div className="flex justify-end gap-2 border-t border-neutral-200 px-6 py-4">
                <Button variant="outline" onClick={close}>
                  Close
                </Button>
                <Button onClick={close}>Approve</Button>
              </div>
            </SidePanel>
          )}
        </Launcher>
      </Specimen>
      <Specimen label='className="w-[400px]" · narrow'>
        <Launcher label="Narrow panel">
          {(open, close) => (
            <SidePanel
              isOpen={open}
              onClose={close}
              className="w-[400px]"
              title="Filters"
            >
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
                <h2 className="text-lg font-medium text-neutral-900">
                  Filters
                </h2>
                <IconButton icon="close" onClick={close} aria-label="Close" />
              </div>
              <div className="flex-1 space-y-3 p-5">
                <InputField
                  label="Search"
                  icon="search"
                  placeholder="Site or asset"
                />
                <InputField
                  label="Min. saving (THB)"
                  type="number"
                  placeholder="0"
                />
              </div>
              <div className="flex gap-2 border-t border-neutral-200 px-5 py-4">
                <Button variant="outline" className="flex-1" onClick={close}>
                  Reset
                </Button>
                <Button className="flex-1" onClick={close}>
                  Apply
                </Button>
              </div>
            </SidePanel>
          )}
        </Launcher>
      </Specimen>
    </Group>

    <Group title="ContextMenu" note="Right-click the boxes">
      <Specimen label="icons · submenu (nested 2 levels) · disabled · separator · danger">
        <ContextMenu
          trigger={<MenuTarget>Right-click me</MenuTarget>}
          items={MENU}
        />
      </Specimen>
      <Specimen label="plain items (no icons)">
        <ContextMenu
          trigger={<MenuTarget>Right-click me (plain)</MenuTarget>}
          items={[
            { label: "Edit", onClick: done("Edit") },
            { label: "Duplicate", onClick: done("Duplicate") },
            { type: "separator" },
            { label: "Delete", onClick: done("Delete"), danger: true },
          ]}
        />
      </Specimen>
    </Group>
  </Section>
);
