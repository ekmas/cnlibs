// The AGENTS.md that pixel/cnlibs users drop into their own projects, so the coding
// agents working there know how to set the library up and how its components
// are built. Shown on /docs/agents and served raw at /agents.md. Keep it to
// what a project that installed pixel/cnlibs from the registry actually has: the
// components and the pixel utilities that ship with them. Site-only features
// (Pixel settings, px-edge-*) don't belong here.

export function agentsMd(siteUrl: string): string {
  return `# pixel/cnlibs components

This project uses pixel/cnlibs (${siteUrl}): shadcn/ui components with pixel corners, built on Base UI and Tailwind CSS v4. The shadcn CLI installs them into the project's ui folder (\`components/ui/\`, or \`src/components/ui/\` in an app with a \`src\` folder: wherever \`components.json\`'s \`ui\` alias points). Read this before changing them or building UI with them.

## Setup

pixel/cnlibs works in any React 19 app with Tailwind CSS v4 (Next.js, Vite, TanStack Start, React Router, Astro, Laravel and others). Every command is a shadcn CLI command; \`-b base\` picks Base UI, which the components are built on (not Radix). The commands below pass every flag that skips a question, so they run without a terminal to answer prompts.

- **New app**: \`npx shadcn@latest init ${siteUrl}/r/setup/modern-minimal.json -b base -t <framework> -n <name>\` creates the app in a new \`<name>\` folder; run every later command in that folder. \`-t\` is \`next\`, \`vite\`, \`start\`, \`react-router\` or \`astro\` (without it the CLI asks; without \`-n\` it asks for the name). It sets the app up like the docs: the Modern Minimal theme's colors, the pixel utilities, the pixel style Fine checker with Speck corners at 5px (see "Pixel styles and textures"), the Cloude font, 120% size (\`--ui-scale: 1.2\`, 1 below 40rem; see "Sizing"), the Argyle texture's \`px-texture-argyle\` utility, and Button. \`/r/setup/<slug>.json\` does the same with any theme.
- **Laravel**: \`-t laravel\` doesn't create an app. Create it with \`laravel new --react\` (its React starter kit uses shadcn/ui), then follow the existing-app step.
- **Existing app that uses shadcn/ui**: \`npx shadcn@latest add ${siteUrl}/r/themes/<slug>.json --overwrite -y\`. \`--overwrite\` replaces an existing \`button.tsx\` with the pixel/cnlibs one, and \`-y\` skips the CLI's confirmation before it overwrites the CSS variables. The new Button is Base UI's: change any \`<Button asChild>\` in the app to the \`render\` prop (see "Components"). To keep the app's own colors, skip the theme: every component brings the pixel utilities with it (its \`pixel-utilities\` dependency).
- **Existing app without shadcn/ui**: set up Tailwind CSS v4 and an \`@/\` import alias first (https://ui.shadcn.com/docs/installation has the steps per framework; \`init\` stops without them), then run \`npx shadcn@latest init ${siteUrl}/r/themes/default.json -b base\` in its folder. For an existing app the commands here install the theme alone; \`${siteUrl}/r/setup/<slug>.json\` (with \`add\` or \`init\`) also brings the docs' pixel style, font and 120% size, which scales the whole app's spacing and text.
- **Themes**: \`default\` is the pixel/cnlibs theme; every theme's slug is at ${siteUrl}/theme (e.g. \`vercel\`, \`modern-minimal\`, \`catppuccin\`). shadcn/ui's colors are \`${siteUrl}/r/themes/shadcn/<base>-<theme>-<chart>.json\`, e.g. \`neutral-blue-blue\` (the theme page builds the slug). A theme sets the light and dark colors, the radius and Geist Pixel, and adds the pixel utilities and Button. Switching themes is the same \`add\` again.
- **Components**: \`npx shadcn@latest add ${siteUrl}/r/<name>.json\`, several URLs in one command (e.g. \`button\`, \`card\`, \`dialog\`). Their dependencies come along. The list is at ${siteUrl}/docs/components; each page has examples. Shorter names: add \`"registries": { "@pixel": "${siteUrl}/r/{name}.json" }\` to \`components.json\`, then \`npx shadcn@latest add @pixel/card @pixel/input\`.
- **Charts**: \`npx shadcn@latest add ${siteUrl}/r/dither-kit/<chart>.json\` (\`area-chart\`, \`bar-chart\`, \`pie-chart\`, \`radar-chart\`, or \`dither-kit\` for all), into a \`dither-kit\` folder in the components folder (\`components.json\`'s \`components\` alias, e.g. \`src/components/dither-kit/\`). Examples are at ${siteUrl}/charts. Series colors come from the theme: \`green\`, \`blue\`, \`purple\`, \`pink\` and \`orange\` are \`--chart-1\` to \`--chart-5\`, \`red\` is \`--destructive\` and \`grey\` \`--muted-foreground\` (shades of grey with a neutral theme).
- **Optional**: another pixel font (see "Fonts"), sizing with \`${siteUrl}/r/ui-scale.json\` (see "Sizing"), a pixel style and texture (see "Pixel styles and textures").
- The installed files are the project's to edit; there's no package to update.

## Workflow

1. **Check the project.** Look for \`components.json\` and the global CSS file it points to. If the ui folder has components with \`px-rounded-*\` classes, pixel/cnlibs is set up.
2. **Set it up if it isn't** (see "Setup").
3. **Add the components the task needs**, several in one command.
4. **Build with them.** Compose the installed components first; for a pattern (a form, a data table, a sidebar layout, a chat), read the component's examples at ${siteUrl}/docs/<name> before writing your own.
5. **Draw anything custom with the pixel utilities** (below), never \`rounded-*\` or \`border\`.
6. **Run the checklist** at the end before you finish.

## How the corners work

Corners are not \`border-radius\`. Each component is clipped to a stepped silhouette with \`clip-path\`, and its border and focus ring are pseudo-elements inside that silhouette. The utilities (defined with \`@utility\` in the global CSS):

- \`px-rounded-sm\` (one-step notch) and \`px-rounded-md\` (two-step staircase) clip the element. One-sided variants (\`px-rounded-t-md\`, \`-b-md\`, \`-l-md\`, \`-r-md\`, \`-tl-md\`, \`-tr-md\`, \`-bl-md\`, \`-br-md\`, \`-t-sm\`, \`-b-sm\`, \`-l-sm\`, \`-r-sm\`) notch only some corners, for pieces that sit flush against a neighbour.
- \`px-border-sm\` / \`px-border-md\` (and matching one-sided variants) draw the notched border as \`::before\`. Pair each with the same-size \`px-rounded-*\`.
- \`px-ring\` is the focus ring: on \`:focus-visible\` the element's own \`background-color\` becomes the ring color, and \`::after\` paints the visible face on top, inset by the ring width.
- \`px-ring-solid\` (with \`px-ring\` and the \`px-border-*\` matching the element's \`px-rounded-*\`) draws the ring as a solid band around the face instead, for elements with no border of their own: the border stays hidden until focus, then becomes the ring (\`--px-ring-color\`), and the face moves in to meet it. The Accordion trigger and the default Toggle use it.
- \`px-line\` declares \`--px\` (one pixel: \`--pixel-size\` times \`--ui-scale\`) on a separator, which sizes itself with it: \`h-(--px)\` for a horizontal line, \`w-(--px)\` for a vertical one. Every separator uses it, so lines are one pixel thick. \`px-line-b\` draws a line's pixels in the pixel style's pixel type, like a border's (it marks the element's bottom pixel row, so it fits a horizontal line or a \`border-b\`); \`px-line-t\`, \`px-line-l\` and \`px-line-r\` mark the top row or a side column. A line of your own: \`h-(--px) px-line px-line-b bg-border\`, or \`border-t px-line px-line-t border-t-(length:--px)\`. Table lines are the cells' borders (the table is \`border-separate\`), since a collapsed border can't take the pattern.
- \`px-pad\` pads a framed container of items (menus, Select, Combobox lists, Command, Menubar, the Navigation Menu, the date pickers' calendar) one pixel in from its \`px-border-*\`: the border's width plus \`--px\`, so the gap stays one pixel when a pixel look widens the border. On an element that already has a \`p-*\` class (Calendar's \`p-2\`), write \`px-pad!\`: \`cn()\` doesn't know \`px-pad\` is padding, so it keeps the \`p-*\`, which wins.
- \`px-underline\` underlines a text link with a pixel zigzag in its text color (gone on hover). It's an absolutely positioned \`::after\` hanging 4px below the element's box, so it never changes the layout; don't put it on an element whose \`::after\` is already taken (\`px-ring\`'s face). Button's and Badge's \`link\` variants wrap their label in a span that carries it, and links in descriptions (Field, Item, Empty, Alert, Dialog, Accordion, Marker) get it through \`[&_a:not([data-slot])]:px-underline\`, which skips anchors that are components (a Button rendered as a link). Use it on your own text links instead of \`underline\`.

A panel of your own: \`<div className="bg-card p-4 px-rounded-md px-border-md [--pixel-size:4px]">\`.

Variables (set them with Tailwind arbitrary properties, e.g. \`[--pixel-size:4px]\`):

| Variable | What it does | Default |
| --- | --- | --- |
| \`--pixel-size\` | Size of one corner step | \`3px\` |
| \`--px-border-color\` | Border color | \`var(--border)\` |
| \`--px-border-width\` | Border thickness | \`2px\` |
| \`--px-border-offset\` | Insets the border from the edge (set it to the ring width so the ring sits outside the border) | \`0px\` |
| \`--px-bg\` | Face color of a \`px-ring\` element | \`transparent\` |
| \`--px-ring-color\` | Focus ring color | \`--ring\` at 50% |
| \`--px-ring-width\` / \`--px-face-offset\` | Ring thickness / face inset | \`2px\` |

## Rules

1. **On a \`px-ring\` element, set the fill with \`--px-bg\`, never \`bg-*\`.** Buttons, toggles, tabs, badges, items and the Select, Accordion and Navigation Menu triggers are \`px-ring\` elements (look for the class); their real background is the focus ring. States follow the same rule: \`hover:[--px-bg:var(--accent)]\`, \`data-active:[--px-bg:var(--secondary)]\`. If \`--px-bg\` is transparent while focused, the ring color fills the whole element. Elements without a ring (Card, Alert, Empty, inputs, menu items) take \`bg-*\` as usual.
2. **Don't add \`rounded-*\`, \`border\`, \`ring-*\`, \`outline\` or outer \`shadow-*\` to pixel components.** \`clip-path\` cuts off anything drawn outside the silhouette, and borders/rings are already drawn as pseudo-elements.
3. **Don't use \`::before\` / \`::after\` on elements with \`px-border-*\` or \`px-ring\`.** They're taken.
4. **Change shape and color through the variables**, not by editing the polygons in the CSS.
5. **Merge classes with \`cn()\`** (\`lib/utils.ts\`, clsx + tailwind-merge), so a later \`[--px-bg:…]\` overrides an earlier one.
6. **Scope state overrides to the variant they patch** (e.g. \`group-data-[variant=line]/tabs-list:focus-visible:…\`). An unscoped \`focus-visible:\` meant for one variant leaks into all of them.

## Components

- Built on Base UI, not Radix: there's no \`asChild\`. Swap the rendered element with the \`render\` prop, e.g. \`<DialogTrigger render={<Button variant="outline">Open</Button>} />\`. A router link goes the same way: \`<BreadcrumbLink render={<Link href="/" />}>\`.
- Every part has a \`data-slot="…"\` attribute; target parts with \`[data-slot=…]\` or \`*:data-[slot=…]:\` instead of adding classes.
- Variants use \`cva\`; add new ones to the component's \`cva\` call next to the existing ones.
- Dark mode is the \`.dark\` class on \`<html>\` (next-themes in Next.js, or any toggle that sets it). Theme colors are CSS variables (\`--background\`, \`--primary\`, \`--border\`, …) in the global CSS file.
- Where they differ from shadcn/ui's Base UI components:
  - \`AlertDialogAction\` closes the dialog, as \`AlertDialogCancel\` does; its \`onClick\` runs first. To keep the dialog open while work runs, use a \`Button\` and control the dialog's \`open\` state.
  - Toast is Base UI's toast manager, not Sonner: render \`<Toaster />\` once at the root of the app, then \`toast.add({ title, description, type })\` (\`type\`: \`success\`, \`info\`, \`warning\`, \`error\` or \`loading\`) or \`toast.promise(promise, { loading, success, error })\`, with \`toast\` from the toast component. Toasts sit above dialogs.
  - Empty always draws a frame; inside a Card section between dividers, hide it with \`[--px-border-color:transparent]\`.

## Sizing (optional \`ui-scale\` item)

With the \`ui-scale\` item installed, \`--ui-scale\` sizes everything: spacing, text, pixel corners (pixel sizes round to whole pixels) and the components' own widths (dialogs, sheets, tooltips, toasts). Set it in the global CSS (\`:root { --ui-scale: 1.25; }\` for 25% bigger), or on any element (\`className="[--ui-scale:1.25]"\`) to scale just that part of the page. Without the item, the pixel utilities treat it as \`1\`.

- Text scales through the \`text-*\` classes. Text with none keeps the browser's 16px, so give the body (or the scaled element) \`text-base\`.
- In arbitrary values, write spacing as \`--spacing(n)\` (\`px-[max(--spacing(3),1rem)]\`), not \`var(--spacing)\`, which keeps the page's scale inside a scaled element.
- A pixel style's pixel size stays as picked at any scale (everything else still scales). The Switch and the Slider's thumb keep their size too.

## Pixel styles and textures (optional items)

- A pixel style changes how every component is drawn, as the site's Customize menu does: \`npx shadcn@latest add ${siteUrl}/r/pixel-styles/<type>-<corner>-<size>-<shadow>.json\` (${siteUrl}/docs/pixel-styles builds the command). Pixel type (\`regular\`, \`cross\`, \`checker\`, \`fine\`, \`plus\`, \`corners\`, \`pillars\`, \`pinwheel\`), corner shape (\`md\` 2 steps, \`sm\` 1 step, \`steps3\`, \`notch\`, \`speck\`), pixel size (3 to 5; 4 at most with \`steps3\`) and button shadow (\`none\`, \`ledge\`). It's CSS only: an \`@layer pixel-style\` block inside \`@layer base\` (the pixel size on every element as \`--px-size-override\`, the shape and pixel-type variables the \`px-rounded-*\`/\`px-border-*\` utilities read, and corner room), some \`@property\` rules, and unlayered \`[data-slot="button"]\` rules for a shadow (none on button-group items). Don't edit components to change the look; reinstall instead. The CLI merges CSS, so a second style lands on top of the first and keeps whatever the new one doesn't set (a shadow, a corner shape). To switch styles, first delete the \`@layer pixel-style\` block, then the \`@property --px-size-override\`, \`--px-clip\` and \`--pxt-*\` rules and the \`[data-slot="button"]\` shadow rules at the end of the file.
- \`[--px-size-override:initial]\` on an element (and on its \`[&::before]\`/\`[&::after]\` if it draws a border or ring) opts it out of the style's pixel size; the variable isn't inherited, so its children keep it.
- A texture is \`npx shadcn@latest add ${siteUrl}/r/textures/<texture>-<type>.json\`: a \`px-texture-<texture>\` utility in one pixel type's pixels. It paints the whole element, so use an empty layer behind content: \`<div aria-hidden className="pointer-events-none absolute inset-0 px-texture-hearts" />\` inside a \`relative\` parent, with the content after it in its own \`relative\` element. \`--px-texture-color\` (default \`--foreground\`), \`--px-texture-opacity\` and \`--px-texture-size\` (default the style's pixel, else 4px) adjust it.

## Fonts

The components are drawn for a pixel font as the sans and heading font (\`--font-sans\`, \`--font-heading\`): Geist Pixel, which every theme installs (on its own: \`npx shadcn@latest add ${siteUrl}/r/fonts/geist-pixel.json\`). Another pixel font is \`npx shadcn@latest add ${siteUrl}/r/fonts/<font>.json\` (\`pixelbasel\`, \`cairopixel\`, \`pixeloid\`, \`w95fa\`, \`pixel-times\`, \`pixel-operator\`, \`minecraftia\`, \`rainyhearts\`, \`cloude\`; ${siteUrl}/docs/fonts shows them). A font item adds \`@font-face\` rules for its files, served from ${siteUrl}/fonts, and sets both variables in \`@theme inline\`, which wins over a framework template's own font variable. Every font but Geist Pixel has a \`size-adjust\` that sizes it to Geist Pixel's capitals, and its \`ascent-override\`/\`descent-override\` give it Geist Pixel's line box with the capitals centered, so components keep their proportions; keep those descriptors if you self-host the files (change only the \`url()\`). The CLI can't tell an \`@font-face\` it wrote before from a new one, so adding a font or a theme again appends another copy of the same rules; they're harmless (the file downloads once), and you can delete the repeats. Keep each font's license with it (${siteUrl}/docs/fonts); Minecraftia (CC BY-SA) needs credit to Andrew Tyler, and changes to it stay under that license.

## Gotchas

- **The focus ring "blinks" with \`transition-all\`.** If \`--px-bg\` changes instantly while \`background-color\` is still transitioning, the ring color shows for a moment. Narrow the transition: \`[transition-property:color]!\`.
- **Disabled Base UI triggers stay focusable** (\`aria-disabled="true"\`, not \`disabled\`). \`aria-disabled:pointer-events-none\` doesn't stop \`:focus-visible\`; add \`aria-disabled:[--px-ring-color:transparent]\` to hide the ring.
- **Small elements need small pixels and the 1-step corner.** A big \`--pixel-size\` on a small control makes the corners overlap; the components use 1–2px for checkboxes and thumbs, 3–4px for inputs and buttons, 5px for cards and popups. Small controls (badges, kbd, switches, slider and progress tracks, tabs, calendar days, menu items, avatars, and the \`xs\`/\`sm\` sizes of buttons, toggles and selects) use \`px-rounded-sm\`/\`px-border-sm\`: a deeper corner would leave them no flat edge. Button and toggle groups keep a small item's 1-step corner at their ends.
- **A dialog never scrolls itself.** Its pixel frame is a \`::before\` layer, so on a scrolling \`DialogContent\` it scrolls away with the content, and the scrollbar lands on the frame. For tall content cap the dialog and scroll a body inside it, as shadcn's scrollable dialog does: \`className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)_auto]"\` on \`DialogContent\` (header, body, footer) and \`<div className="-mx-4 min-h-0 overflow-y-auto px-4">\` around the body, which keeps its scrollbar in the padding, inside the frame.
- **Measure sizes with transitions off.** Buttons use \`transition-all\`, so a height read right after a change can be the old one.
- **Imports follow the project's alias.** The docs' examples import from \`@/components/ui/…\`; the CLI rewrites the installed files to the aliases in \`components.json\`, but code copied from an example doesn't change. A React Router app made by \`init\` uses \`~/\`, so write \`~/components/ui/…\` there.

## Checklist

- No \`rounded-*\`, \`border\`, \`ring-*\`, \`outline-*\` or outer \`shadow-*\` on an element with a \`px-*\` utility, and no \`::before\`/\`::after\` content on one with \`px-border-*\` or \`px-ring\`.
- Every \`px-ring\` element is filled with \`--px-bg\`, in every state.
- Each \`px-border-*\` is paired with the same size of \`px-rounded-*\` (\`-sm\` with \`-sm\`, \`-md\` with \`-md\`).
- Small controls use the \`-sm\` utilities and a 1–3px \`--pixel-size\`.
- Triggers swap their element with \`render\`; there's no \`asChild\`.
- Classes are merged with \`cn()\`.
`;
}
