![Hoprift Components — Shared UI for Studio, Platform and Ops](docs/images/components.svg)

# Hoprift Components

Shared UI for Studio, Platform and Ops. Studio supplies the default dark theme. Import only the entry points needed by your app. React 19 and React DOM are supplied by the host. The source package targets TypeScript-aware bundlers such as Vite.

| Import from @hoprift/components | Contents |
| --- | --- |
| /icons/studio | SidebarIcon, UsageIcon, GameIcon and PlayerAvatar |
| /icons/platform | PlatformIcon for coin, console, rocket and crown |
| /icons/ops | OpsIcon, OpsIconName and opsIcons for all eleven console sections |
| /theme.css | Studio theme variables |
| /studio | Dropdown, DropdownOption, DeleteDialog and PlayerAvatar |
| /avatar | PlayerAvatar with deterministic friend-code colors |
| /select | Native Select for forms, filters and long lists |
| /primitives | Badge, Avatar, GameTile and TextSearch |
| /charts | Sparkline, LineChart, DonutChart, StackedBarChart and sampleSeries |
| /core.css and /select.css | Avatar and select styles for hosts that render SDK markup |

Use Dropdown for Studio menus and Select for form values. Select supports native select props and retains the system picker on touch devices. Override --brand, --accent, --selected, --surface, --field, --line, --text and --muted in the host stylesheet. Chart series colors and game icons are supplied by the application.

## Develop locally

Run npm ci, then npm run dev for the gallery. Run npm run typecheck before distributing changes.

## Update an app

Keep Components, Studio, hoprift and ops as sibling directories. Run npm run sync to pack the source once and install the same archive into all three hosts. Use npm run sync -- ops to target one host. The SDK stays standalone and adopts shared styles when the host loads the CSS.

For a new release bump the package version first with npm version patch --no-git-tag-version. Commit the new vendor archive, package.json and package-lock.json in each updated app and remove obsolete archives when no longer referenced. Builds and npm ci use the pinned archive without access to sibling repositories. Edit component sources here and run the consuming apps' browser tests after updating.

## Charts

Use the gallery replay button to preview chart transitions. LineChart supports pointer inspection and the arrow, Home, End and Escape keys. Keep chart and bar keys stable during polling. Change the chart key when the user selects a different metric or period. The system reduced-motion preference disables the entrances.
