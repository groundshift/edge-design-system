import ReactMarkdown, { type Components } from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { tw } from "@/utils/tw";

import "katex/dist/katex.min.css";
import "./styles.css";

// Links leave the app in a new tab without handing it our window.
const components: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

type Props = { children: string; className?: string };

/**
 * Agent-written Markdown: GitHub-flavoured (tables, strikethrough, task
 * lists) and KaTeX maths, in Edge Mono type (square tables with hairlines,
 * inline code in ink on neutral-100).
 */
export const Markdown = ({ children, className }: Props) => (
  <div className={tw("edge-markdown", className)}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeKatex]}
      components={components}
    >
      {children}
    </ReactMarkdown>
  </div>
);
