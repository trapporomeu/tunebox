# Changelog

All notable changes to Tunebox are recorded here. Each release has a
`## [X.Y.Z]` section; the release workflow publishes that section as the
GitHub release notes.

## [Unreleased]

## [0.8.6]

- Windows "Apps & features" now lists Tunebox's publisher, website, help
  and update links.
- The generated-audio list no longer hides behind the text box in small
  windows, and a generation whose details wrap no longer overlaps its own name.
- The favorite and actions buttons next to each generated audio are larger
  and easier to see.
- The voice editor opens below the window buttons, so its close button is no
  longer where the app's own close button is.
- With a voice selected, the Voices table hides its least important columns
  instead of scrolling sideways under the voice panel.

## [0.8.5]

- The "What's new" page in Settings shows each version's notes correctly on
  Windows: the first change no longer sits next to the version number, and
  changes written over two lines stay together.
- Settings → MCP shows where tunebox-mcp is really installed instead of a
  "Program Files" folder it is not in.
- Settings → GPU says plainly when a graphics card was found but its backend
  is not downloaded yet, instead of an English note.
- Counts of zero read naturally in Portuguese and French ("0 linhas").
- Generation details in the history wrap instead of being cut off.

## [0.8.4]

- The language list when editing a voice now shows language names in the
  app's language (it showed "Portuguese" instead of "Português").
- The voices table no longer squeezes its columns in a small window; it
  scrolls sideways instead of cutting the headers off.
- The starter voice created during setup no longer gets an English
  description.
- The window buttons on Windows are larger and evenly spaced.

## [0.8.3]

- The About page no longer shows the icon credit.
- Selection menus have a new look: the chosen option shows a check on the right,
  the menu has a softer shadow, and the arrow turns while it is open.
- Scrollbars are back, now thin and rounded in the app's colors.

## [0.8.2]

- New icons across the whole app, in a softer, rounder style. They follow
  the light and dark themes.
- On Windows the app draws its own minimize, maximize and close buttons at
  the top, so the old gray Windows title bar is gone. You can still drag the
  window by the top strip and resize it from the edges.
- The About page credits the icon set.

## [0.8.1]

- Closing the window on Windows now really closes Tunebox. Before, it kept
  running hidden, and opening it again started a second copy.
- Opening Tunebox while it is already open brings the open window forward.
- The startup screen, the "not ready" messages in Captures and Generate, the
  notices and the speech language names now follow the app language.
- New speech starts in the app language when no voice is chosen yet.
- The Voices page shows a message and a button when there are no voices.
- The Generate box controls no longer squeeze at the default window size,
  and the Settings search box no longer gets cut off.
- Logs color only warnings and errors, not every line.
- The Windows installer has the Tunebox icon and no longer ships empty Mac
  files.

## [0.8.0]

- New look: rounded, calmer interface with its own colors, icon and symbol.
- The app runs in any language. Eleven come translated; any other is
  translated once by the local language model and kept on this computer.
- The local server moved to port 17620, so Tunebox and Voicebox can run on
  the same computer. Agents set up for 0.7.1 need the new address.
- Brazilian Portuguese translation finished.

## [0.7.1]

First Tunebox release.

- Based on the Voicebox 0.7.1 codebase (MIT), renamed to Tunebox.
- Updates, GPU backends (CUDA / ROCm) and source downloads now come from this
  repository's releases.
- The keyboard-tap library (`keytap`) is vendored in
  `tauri/src-tauri/vendor/keytap`, so the build no longer depends on an
  external author's crate.
- Links to the original project's website, Discord and donation pages were
  removed. Voicebox Cloud stays off and no longer points at any hosted service.
