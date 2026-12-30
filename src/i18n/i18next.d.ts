import "i18next";
import type common from "./locales/en/common.json";

/** Keys are typed from the English file: a missing key fails tsc. */
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: { common: typeof common };
  }
}
