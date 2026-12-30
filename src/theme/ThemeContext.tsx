import { createContext } from "react";
import type { ThemeContextValues } from "./ThemeProvider";

export const ThemeContext = createContext<ThemeContextValues | null>(null);
