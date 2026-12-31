# This is NOT the Gnim you know

This version has breaking changes — APIs, conventions, and file structure may
all differ from your training data. Read the full documentation in
`node_modules/gnim/llms-full.txt` (resolved from this file's directory; in
monorepos the `gnim` package may not be visible from the repo root) before
writing any code. Heed deprecation notices.

# Writing code here

## Before writing code

- Read the actual codebase first, not only the file you will change. Open the
  closest existing features in full: components, constants, helpers and styles.
- Before coding, name what you will reuse from them: structure, naming, sizes,
  spacing, colors, state maps, easing and transitions.
- Match their level of detail. New UI needs the same care as the wallpaper
  picker: motion, hover and selected states, and a real empty state.
- For UI, compare a screenshot with an existing feature before calling it done.
  If it looks plainer or out of place, it is not finished.

## Code style

- Write the least code that fully does the job. Before writing anything, look for
  an existing helper, hook, component or library function and reuse it. Then
  reread the result and cut whatever can go.
- No comments. Make names and structure explain the code. The only exceptions are
  tool directives (`biome-ignore`) and a one-line why for a workaround that would
  otherwise look like a mistake.
- Use arrow functions by default. Use `function` only for overloads and for a
  file's main component, which is `export default function Name()`. Smaller
  components in the same file are arrow functions.
- Loop over lists with `forEach`. Use `for...of` only when the loop needs `await`,
  `break` or an early `return`, or when its body is a single assignment.
- Listen to signals with `connectSignal`, never `.connect()`.
- Destructure objects when it removes repetition
  (`const { connector } = monitor`), not for a single use.

## Structure

- Keep code in the feature that uses it. Move it to `components/`, `hooks/` or
  `lib/` only when a second feature needs it.
- Features never import from each other.
- A module is a single file (`Clock.tsx`) until it needs a second one, then a
  folder with `index.tsx` (`Workspaces/`).
- One job per file. When a file mixes constants, helpers and logic, turn it into
  a folder split by job, with the entry point in `index.ts` (`lib/styles/`:
  `constants.ts`, `css.ts`, `plugin.ts`).
- Import from the same folder or below with `./`. Use `@/` for everything else.
  Never use `../`.

## Services and hooks

- Components and feature code access services only through `src/hooks/useX`. Only
  hooks, `App.tsx` (lifecycle) and non-UI code (services, request handlers) may
  call `XService.get_default()`.
- UI code never disposes a service.
- Services read and write config through `@/config/store`, and state through
  `@/state`. Config is what a settings panel would change. State is what the shell
  remembers by itself, like launch counts.
- Service hooks always live in `src/hooks/`, even with one user. Name them after
  what the UI needs (`useTheme`, not `useConfig`).
- Keep hooks thin: expose accessors and wrap methods, no feature-specific logic.
  `computed` directly in components is fine.
- Use a plain function by default, and a context provider only when setup must be
  shared.

## Styling

- Style with Tailwind classes. Use `scss/` only for global styles or GTK nodes
  that classes can't reach.
- Use `useTheme()` values for numeric widget props (`spacing`, `pixelSize`),
  never raw numbers.
- Use semantic colors only (`surface`, `surface-raised`, `foreground`, `muted`,
  `primary`, `secondary`, `accent`), never raw palette colors like `zinc-300`.
  Define new ones in `scss/defaults/colors.scss`, `templates/colors.scss` and
  `tailwind.extend.css`.
- Interactive widgets need hover, focus and active styles.
- Icons are Lucide SVGs in `src/lib/icons.ts`, rendered with `<Icon name>`. Never
  use text characters as icons.

## Dependencies

- Use pnpm only, never bun or npm. Run it through `nix develop -c`.
- Ask before adding a dependency. Check `es-toolkit`, `gnim`, `@gnim-js/*` and
  GLib/Gio first.
- Use `es-toolkit` helpers instead of hand-writing utilities.

## Before calling work done

- Run `nix develop -c pnpm check`. Report failures, and add no new ones.
- For UI changes, run `nix develop -c pnpm dev` and check that it starts without
  errors. Say what needs checking by eye.
