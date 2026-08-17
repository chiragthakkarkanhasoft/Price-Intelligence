/**
 * Font / text colors sampled from the Price Intelligence dashboard screenshot.
 * Primary text is deep indigo-navy (not cool slate gray).
 */
export const textColors = {
  /** Main headings, KPI values, brand name, table body emphasis */
  primary: "#1A1744",
  /** Product comparison section titles */
  productTitle: "#0d0da8",
  /** Body labels, inactive nav, metric descriptions */
  secondary: "#6B6B8F",
  /** Subtitles, table headers, secondary labels */
  muted: "#7A7A9A",
  /** Captions, timestamps, "vs last 7 days", footer note */
  subtle: "#9494B0",
  /** Select / filter values */
  strong: "#3D3D5C",
  /** Default table / list body text */
  body: "#2A2A50",
  /** Sidebar inactive nav */
  nav: "#4A4A6A",
  /** Active nav / brand accent text */
  accent: "#6C5CE7",
  /** Key business metric percentages & View links */
  link: "#3B6FE8",
  /** Positive trend / health / price decrease */
  success: "#0F9D58",
  /** Negative trend / high severity / price increase */
  danger: "#E53935",
  /** Medium priority / warning */
  warning: "#E67A00",
  /** White on purple buttons */
  inverse: "#FFFFFF",
} as const;
