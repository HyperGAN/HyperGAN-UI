# Runtime status

The renderer disables Node integration, uses context isolation and sandboxing,
and blocks navigation and popup windows outside the application document.
The security event tests run with `node --test tests/window-security.test.cjs`.

The lock selects Electron 45.5.0. Vite serves the development renderer on
localhost:3000 and builds relative asset URLs into `build/` for Electron's
local file loader. Run `npm test` for the renderer and navigation tests,
and `npm run pack` to build an unpacked application.

The December 2026 Linux x64 check opened both the production build and its
packaged ASAR in a sandboxed Electron BrowserWindow. Both rendered the listener
and Ping button. The package lock scan covered 364 unique public npm package
and version pairs and returned zero OSV matches. The minimatch overrides apply
to the affected major requirements in app-builder-lib and @electron/universal.

Before distribution, exercise the signed GUI and installer on each supported
platform. Installed copies need the rebuilt package and a restart.
