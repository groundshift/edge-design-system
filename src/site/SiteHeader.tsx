import { NavLink } from "react-router-dom";
import { IconButton } from "@/components/Buttons/IconButton";
import Icon from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { useTheme } from "@/theme/useTheme";
import { tw } from "@/utils/tw";
import { REPO_URL } from "./links";

const PAGES = [
  ["/", "Overview"],
  ["/mono", "Edge Mono"],
  ["/classic", "Edge Classic"],
] as const;

export const SiteHeader = () => {
  const { resolved, setPreference } = useTheme();
  const next = resolved === "dark" ? "light" : "dark";
  return (
    <header className="flex h-12 shrink-0 items-center gap-4 border-b border-neutral-200 px-4 sm:gap-8 sm:px-6">
      <Logo variant="mark" className="h-5 w-5 shrink-0" />
      <nav className="flex h-full gap-4 sm:gap-6" aria-label="Pages">
        {PAGES.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              tw(
                "flex h-full items-center whitespace-nowrap border-b-2 border-transparent text-sm text-neutral-500 transition-colors duration-ground hover:text-neutral-900",
                isActive && "border-neutral-900 text-neutral-900",
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-3">
        <a
          href={REPO_URL}
          className="hidden items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900 sm:flex"
        >
          GitHub
          <Icon icon="arrow-outward" aria-hidden className="h-3.5 w-3.5" />
        </a>
        <IconButton
          icon={next === "dark" ? "dark-theme" : "light-theme"}
          aria-label={`Switch to ${next} theme`}
          onClick={() => setPreference(next)}
        />
      </div>
    </header>
  );
};
