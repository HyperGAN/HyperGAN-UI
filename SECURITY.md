# Runtime status

The renderer disables Node integration, uses context isolation and sandboxing,
and blocks navigation and popup windows outside the application document.
Run `npm test` to check the renderer and navigation policy.

Use Node 26.15.1 and `npm ci --ignore-scripts` for the development tools.
Vite serves the renderer on localhost:3000 and builds relative asset URLs
into `build/` for Electron's local file loader. Run `npm run pack` to build
an unpacked application with Electron 45.8.1. The packager stages the Vite
build, main process, window security module and minimal package metadata in
a temporary directory. Only those inputs go into the application archive.

On December 12, 2026, with Electron 45.7.0 and React 16, the Linux x64 check
loaded both the production build and the packaged ASAR in a sandboxed
Electron BrowserWindow. Both rendered the listener and Ping button. The checks confirmed that the renderer had
no Node integration, used context isolation and retained web security.
The clean install returned zero findings from `npm audit`.

Before distribution, exercise the signed GUI and installer on each supported
platform. Installed copies need the rebuilt package and a restart.
