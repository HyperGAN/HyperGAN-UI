# Runtime status

The renderer disables Node integration, uses context isolation and sandboxing,
and blocks navigation and popup windows outside the application document.
The security event tests run with `node --test tests/window-security.test.cjs`.

The dependency lock now selects Electron 45.5.0. The renderer build uses relative
asset URLs so the packaged application can load from a local file. The December
2026 check launched that build in headless Electron on Linux and confirmed that
the HyperGAN listener and Ping button rendered.

Before distributing a release, complete the native security qualification and
exercise the packaged GUI on each supported platform. Existing installed copies
need a rebuilt package and restart. The Create React App build chain still
carries advisory matches in its CSS, SVG and development-server dependencies.
