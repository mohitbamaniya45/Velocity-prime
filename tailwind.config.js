tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "on-primary-fixed": "#002022",
              "on-tertiary-fixed": "#1b1c1c",
              "primary-fixed": "#7df4ff",
              "primary-container": "#00f0ff",
              "surface-dim": "#121416",
              "secondary-container": "#c3f400",
              "surface-bright": "#38393c",
              "surface-container-lowest": "#0c0e10",
              "on-tertiary-fixed-variant": "#464747",
              "inverse-on-surface": "#2f3133",
              "surface-container": "#1e2022",
              "tertiary-fixed": "#e4e2e2",
              "inverse-primary": "#006970",
              "tertiary": "#f7f5f5",
              "on-primary-container": "#006970",
              "surface-tint": "#00dbe9",
              "inverse-surface": "#e2e2e5",
              "surface": "#121416",
              "on-secondary-container": "#556d00",
              "surface-container-high": "#282a2c",
              "tertiary-container": "#dad9d9",
              "surface-container-low": "#1a1c1e",
              "surface-container-highest": "#333537",
              "primary": "#dbfcff",
              "on-primary": "#00363a",
              "outline-variant": "#3b494b",
              "on-primary-fixed-variant": "#004f54",
              "on-tertiary": "#303031",
              "background": "#121416",
              "outline": "#849495",
              "on-secondary-fixed": "#161e00",
              "on-surface": "#e2e2e5",
              "on-error-container": "#ffdad6",
              "secondary-fixed-dim": "#abd600",
              "primary-fixed-dim": "#00dbe9",
              "on-error": "#690005",
              "error": "#ffb4ab",
              "error-container": "#93000a",
              "on-surface-variant": "#b9cacb",
              "on-secondary-fixed-variant": "#3c4d00",
              "secondary-fixed": "#c3f400",
              "on-background": "#e2e2e5",
              "secondary": "#ffffff",
              "tertiary-fixed-dim": "#c7c6c6",
              "surface-variant": "#333537",
              "on-tertiary-container": "#5e5f5f",
              "on-secondary": "#283500"
      },
      "borderRadius": {
              "DEFAULT": "0.125rem",
              "lg": "0.25rem",
              "xl": "0.5rem",
              "full": "0.75rem"
      },
      "spacing": {
              "gutter": "16px",
              "touch-target-min": "44px",
              "stack-md": "16px",
              "stack-lg": "32px",
              "safe-margin": "24px",
              "stack-sm": "8px"
      },
      "fontFamily": {
              "headline-lg": ["Anybody"],
              "label-caps": ["JetBrains Mono"],
              "headline-lg-mobile": ["Anybody"],
              "body-md": ["Sora"],
              "stat-value": ["Anybody"],
              "body-lg": ["Sora"],
              "headline-xl": ["Anybody"]
      },
      "fontSize": {
              "headline-lg": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
              "label-caps": ["12px", { "lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "700" }],
              "headline-lg-mobile": ["24px", { "lineHeight": "1.2", "fontWeight": "700" }],
              "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
              "stat-value": ["28px", { "lineHeight": "1", "fontWeight": "800" }],
              "body-lg": ["18px", { "lineHeight": "1.5", "fontWeight": "400" }],
              "headline-xl": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800" }]
      }
    }
  }
}
