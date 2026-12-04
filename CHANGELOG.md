# Changelog

All notable changes to Tonebox are recorded here. Each release has a
`## [X.Y.Z]` section; the release workflow publishes that section as the
GitHub release notes.

## [Unreleased]

## [0.7.1]

First Tonebox release.

- Based on the Voicebox 0.7.1 codebase (MIT), renamed to Tonebox.
- Updates, GPU backends (CUDA / ROCm) and source downloads now come from this
  repository's releases.
- The keyboard-tap library (`keytap`) is vendored in
  `tauri/src-tauri/vendor/keytap`, so the build no longer depends on an
  external author's crate.
- Links to the original project's website, Discord and donation pages were
  removed. Voicebox Cloud stays off and no longer points at any hosted service.
