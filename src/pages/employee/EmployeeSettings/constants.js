export const TAB_NAMES = [
  "Notification Settings",
  "Privacy & Security",
  "FAQs",
];

/** Shared white card chrome (padding + shadow) — all Employee Settings panels */
export const SETTINGS_PANEL_SURFACE =
  "w-full rounded-lg bg-white p-[1rem] shadow-md md:px-[2rem] md:py-[1.5rem]";

/** White panel with default vertical rhythm between sections */
export const SETTINGS_PANEL_CARD =
  `flex flex-col gap-[1.5rem] ${SETTINGS_PANEL_SURFACE}`;

/** Figma 938:26584 — notification / privacy toggle rows */
export const SETTINGS_ROWS_STACK = "flex flex-col gap-[24px]";
export const SETTINGS_TOGGLE_ROW_SHELL =
  "flex items-center justify-between gap-4 p-[24px]";
export const SETTINGS_TOGGLE_TEXT_COL =
  "flex min-w-0 w-full flex-col gap-[1px]";
/** Medium/Title/Medium — primary-10, 1rem / 1.5rem / 0.00938rem / 500 */
export const SETTINGS_TOGGLE_TITLE =
  "font-inter text-Medium-Title-Medium text-primary-10";
/** Row subtitle / supporting text — smaller than prior md:Body-Large */
export const SETTINGS_TOGGLE_DESCRIPTION =
  "font-inter text-Regular-Body-Small leading-snug text-neutral-40 md:text-Regular-Body-Medium";

/** FAQ — Figma 938:26808, 938:26811, 938:26817 */
export const SETTINGS_FAQ_ITEMS_STACK =
  "flex w-full flex-col gap-[1rem] md:gap-[1.25rem]";
export const SETTINGS_FAQ_PAGE_TITLE =
  "font-inter text-Medium-Title-Large text-primary-10";
/** Overrides PageTitle default Headline styles for FAQ / settings section titles */
export const SETTINGS_FAQ_PAGE_TITLE_CLASS =
  "!font-inter !text-Medium-Title-Large !text-primary-10";
export const SETTINGS_FAQ_QUESTION =
  "min-w-0 flex-1 text-left font-inter text-Medium-Title-Large text-primary-10";
export const SETTINGS_FAQ_ANSWER =
  "font-inter text-Regular-Body-Large text-neutral-40";
export const SETTINGS_FAQ_CHEVRON_CLASS = "size-5 shrink-0 text-primary-10";

/** Row leading icons — compact vs prior 3rem circle / 1.5rem glyph */
export const SETTINGS_ROW_ICON_CIRCLE =
  "hidden shrink-0 items-center justify-center rounded-full bg-primary-40 p-1.5 md:flex md:h-10 md:w-10";
export const SETTINGS_ROW_ICON_GLYPH = "text-white md:h-5 md:w-5";

/** Toggle illustrations (Lucide) — smaller than prior 3.2 / 2.8 rem */
export const SETTINGS_SWITCH_ON_CLASS =
  "h-10 w-10 cursor-pointer fill-primary-40 text-white";
export const SETTINGS_SWITCH_OFF_CLASS =
  "h-9 w-9 cursor-pointer text-neutral-60";
/** Off-state glyph inside a disabled control (no pointer cursor on icon) */
export const SETTINGS_SWITCH_OFF_STATIC_CLASS = "h-9 w-9 text-neutral-60";

// Figma: row 938:26575; active 938:26576; inactive 938:26577
// Active chip: flex, w 13.6875rem, py-3 px-6, gap 2.5, rounded 0.5rem, bg primary-40
const TAB_LAYOUT =
  "flex w-[13.6875rem] shrink-0 items-center justify-center gap-2.5 overflow-hidden text-ellipsis whitespace-nowrap rounded-[0.5rem] px-6 py-3 text-Medium-Body-Large tracking-[0.5px]";

export const TAB_CLASSES = {
  selected:
    `${TAB_LAYOUT} cursor-pointer !border-primary-40 !bg-primary-40 !text-white transition-colors duration-200 hover:!bg-primary-30 hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2`,
  base:
    `${TAB_LAYOUT} cursor-pointer border border-solid border-primary-40 bg-primary-100 text-primary-40 transition-colors duration-200 hover:bg-primary-95 hover:text-primary-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2`,
};
