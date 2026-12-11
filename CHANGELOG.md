# Changelog

## 6.0.2

### Packaging

- Source maps in `build/` now embed their original sources (`sourcesContent`, via `inlineSources` in `tsconfig.json`). Consumers using `source-map-loader` (e.g. webpack) should no longer emit `Failed to parse source map from '…/src/….ts'` warnings, and debugging works without the sources on disk.

### Public API

No change to exported classes, methods or types.

## 6.0.1

### Breaking changes

- **ESM only.** The published `build/` is now native ES modules (`"type": "module"`, explicit `.js` import specifiers). The CommonJS output is removed: `require('@code-202/cookie-consent')` is no longer supported. Consumers must use `import`.
- **`mobx` is a peer dependency** (`"mobx": "^7"`) instead of a regular dependency. The library no longer ships its own copy of mobx. Install it in your application:
  ```
  yarn add mobx@^7
  ```
  This fixes the "two copies of mobx" problem (e.g. `Cannot set properties of undefined (setting 'NaN')` raised from `reportObserved`) that happened when the application used the ESM build of mobx while the library used its CJS build.
- `mobx` is still installed as a dev dependency so the library's own tests run.

### Packaging

- `exports` now maps `.` to `./build/index.js` (with `types` pointing to `./build/index.d.ts`). The `default` condition points to the same ESM file, so bundlers never fall back to a CJS build.
- `main`, `module` and `types` all point to `build/`.
- `files` is restricted to `build/`: `src/`, `test/`, `coverage/` and config files are no longer published.

### Public API

No change to exported classes, methods or types.
