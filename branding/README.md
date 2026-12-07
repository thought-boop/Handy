# Spokewise brand art

- `sdg-funnel-mark-dark-bg.svg` / `sdg-funnel-mark-light-bg.svg`: the SDG funnel mark (bright for dark backgrounds, muted for light). `src/components/icons/SpokewiseMark.tsx` draws the same geometry with a theme-aware gradient.
- `spokewise-app-icon.svg`: the simplified square app icon. Rasterize to a 1024px PNG and run `bunx tauri icon <png> -o src-tauri/icons` to regenerate every app icon.
- `spokewise-tray-*.svg`: the 64px tray glyphs in `src-tauri/resources/` (white = `tray_idle*`, black = `tray_idle_dark*`, color = `handy*`).
