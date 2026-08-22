import type { CSSProperties } from "react";

// Preserved original dashboard background (CSS gradient).
// Replaced by /images/dashboard-bg.webp in the EHR layout.
export const DASHBOARD_GRADIENT_BACKGROUND: CSSProperties = {
  backgroundImage: `
    linear-gradient(
      315deg,
      #dce9fa 0%,
      #e6eef9 22%,
      #eef1f6 46%,
      #f3f1f3 66%,
      #eee7e9 84%,
      #e5d9dc 100%
    )
  `,
};
