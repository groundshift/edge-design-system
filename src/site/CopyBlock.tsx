import { CopyButton } from "@/components/CopyButton";

/** A block of text to paste somewhere else, with a copy button. */
export const CopyBlock = ({ text, label }: { text: string; label: string }) => (
  <div className="flex items-start gap-2 border border-neutral-200 bg-neutral-50 p-3">
    <pre className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-xs leading-5 text-neutral-700">
      {text}
    </pre>
    <CopyButton value={text} label={label} />
  </div>
);
