import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import postcss from "postcss";

const REPO_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);

// The generated artifacts are committed with LF, but a Windows checkout
// (core.autocrlf) may hold CRLF working-copy sources — normalize so the
// inlined `content` strings are byte-identical across platforms.
function readSource(absolutePath) {
  return fs.readFileSync(absolutePath, "utf8").replace(/\r\n/g, "\n");
}

// registry.json and public/r/**/*.json are committed artifacts served to
// real users, so the default run always bakes in the production SITE_URL
// regardless of the ambient shell's NODE_ENV — only an explicit `--dev` flag
// (`pnpm registry:build:dev`) points the generated registryDependencies at
// the local dev server, for testing an in-progress component end to end via
// `shadcn add`/`init` without publishing it first. `--test` (`pnpm
// registry:test`) implies the same local-server intent for its one-off file;
// `--test=<slug>` (e.g. `--test=pastel-dreams`) picks which theme's colors
// it uses instead of the "default" theme.
const TEST_REGISTRY_ARG = process.argv.find(
  (arg) => arg === "--test" || arg.startsWith("--test=")
);
const TEST_REGISTRY_FLAG = TEST_REGISTRY_ARG !== undefined;
const TEST_REGISTRY_SLUG = TEST_REGISTRY_ARG?.startsWith("--test=")
  ? TEST_REGISTRY_ARG.slice("--test=".length)
  : "default";
// `--test-chart` (`pnpm registry:test:charts`, optionally `--test-chart=<family>`,
// e.g. `--test-chart=bar-chart`) is the dither-kit equivalent of `--test`: one
// scratch chart-family item with registryDependencies pointed at the local
// dev server, for trying `shadcn add` against an in-progress dither-kit
// change without regenerating (or committing) the full public/r/dither-kit
// output. Defaults to "area-chart".
const TEST_CHART_ARG = process.argv.find(
  (arg) => arg === "--test-chart" || arg.startsWith("--test-chart=")
);
const TEST_CHART_FLAG = TEST_CHART_ARG !== undefined;
const TEST_CHART_FAMILY = TEST_CHART_ARG?.startsWith("--test-chart=")
  ? TEST_CHART_ARG.slice("--test-chart=".length)
  : "area-chart";
// `--test-ascii` (`pnpm registry:test:ascii`, optionally `--test-ascii=<slug>`,
// default phosphor) is the ascii equivalent of `--test`: one scratch
// registry:style item built exactly like a real palette (tokens, base CSS,
// bundled frame primitives) but pointing its registryDependencies at the
// local dev server, with Button added so `shadcn init` on it exercises a
// full local component install. Written to apps/ascii/public/r/ — gitignored.
const TEST_ASCII_ARG = process.argv.find(
  (arg) => arg === "--test-ascii" || arg.startsWith("--test-ascii=")
);
const TEST_ASCII_FLAG = TEST_ASCII_ARG !== undefined;
const TEST_ASCII_SLUG = TEST_ASCII_ARG?.startsWith("--test-ascii=")
  ? TEST_ASCII_ARG.slice("--test-ascii=".length)
  : "phosphor";
if (
  TEST_REGISTRY_FLAG ||
  TEST_CHART_FLAG ||
  TEST_ASCII_FLAG ||
  process.argv.includes("--dev")
) {
  process.env.NODE_ENV = "development";
} else {
  process.env.NODE_ENV ??= "production";
}

const LIBRARIES = [
  {
    name: "pixel",
    uiDir: "apps/pixel/components/ui",
    hooksDir: "apps/pixel/hooks",
    // Every component depends on the pixel-utilities item (the px-* classes
    // they're drawn with), so `shadcn add` on any one component works in any
    // shadcn project, with or without one of this library's themes.
    utilitiesItem: "pixel-utilities",
    siteUrlModule: "apps/pixel/lib/site.ts",
    // Bundles a ui component's file (and its own dependency chain) into
    // another item's registry entry even though the source file doesn't
    // import it — e.g. breadcrumb's collapsed-items pattern pairs it with
    // dropdown-menu (see content/docs/breadcrumb.tsx), so shadcn add
    // breadcrumb ships both without the base component needing to import
    // DropdownMenu itself.
    extraLocalDependencies: {
      breadcrumb: ["dropdown-menu"],
    },
    // A component's own registry item ships this `@utility` (and any
    // `@keyframes` it names) as `css`, since these live in globals.css
    // rather than being derivable from the component's imports — e.g.
    // skeleton's shimmer relies on animate-pixel-skeleton/pixel-skeleton
    // existing in the consumer's stylesheet.
    componentUtilities: {
      "button-ripple": {
        utilities: ["px-ripple-layer", "px-ripple"],
      },
      button: {
        utilities: [
          "px-gradient",
          "px-gradient-x",
          "px-gradient-y",
          "px-gradient-steps-pixel",
          "px-gradient-steps-6",
          "px-gradient-steps-12",
          "px-ripple-layer",
          "px-ripple",
        ],
      },
      skeleton: {
        keyframes: ["pixel-skeleton"],
        utilities: ["animate-pixel-skeleton"],
      },
      spinner: {
        keyframes: ["pixel-spin-dot"],
        utilities: ["animate-pixel-spin-dot"],
      },
    },
    utilitiesSource: "apps/pixel/app/globals.css",
    outputDir: "apps/pixel/public/r",
  },
  {
    name: "ascii",
    uiDir: "apps/ascii/components/ui",
    hooksDir: "apps/ascii/hooks",
    // The ascii components share frame primitives (components/ascii/
    // ascii-box.tsx, ascii-theme.tsx) and pure helpers (lib/ascii.ts,
    // lib/ascii-theme.ts) that live outside components/ui. Imports under
    // these aliases are followed and bundled into the item, landing at the
    // same relative paths in the consumer's project so the "@/" imports
    // keep resolving. (@/lib/utils is still skipped — shadcn scaffolds it.)
    aliases: [
      {
        prefix: "@/components/ascii/",
        dir: "apps/ascii/components/ascii",
        type: "registry:component",
        target: "components/ascii/",
      },
      {
        prefix: "@/lib/",
        dir: "apps/ascii/lib",
        type: "registry:lib",
        target: "lib/",
      },
      {
        prefix: "@/registry/",
        dir: "apps/ascii/registry",
        type: "registry:lib",
        target: "registry/",
      },
    ],
    outputDir: "apps/ascii/public/r",
    // Standalone items built from aliased (non-ui) entry files. The frame
    // primitives ship as their own registry:component item so a theme can
    // scaffold a project with the ASCII building blocks — and nothing from
    // components/ui — installed by default.
    extraItems: [
      {
        name: "ascii-primitives",
        type: "registry:component",
        title: "ASCII Primitives",
        description:
          "The frame primitives (AsciiBox, AsciiRule, AsciiSide…), the glyph-set context and the lib/ascii string helpers every ascii component is drawn with.",
        entries: [
          "@/components/ascii/ascii-box",
          "@/components/ascii/ascii-chars",
        ],
      },
    ],
  },
];

const THEME_REGISTRIES = [
  {
    name: "pixel",
    themesModule: "apps/pixel/registry/themes.ts",
    siteUrlModule: "apps/pixel/lib/site.ts",
    outputDir: "apps/pixel/public/r/themes",
    // Every theme compiles to a registry:style item, so each one carries the
    // pixel-corner utilities (px-rounded-*, px-border-*, px-ring, px-line, px-pad) and the
    // pixel link underline (px-underline) that the rest of the library depends on for its
    // pixel look.
    utilitiesSource: "apps/pixel/app/globals.css",
    utilityNamePattern: /^px-(rounded|border|ring|line|pad|underline)(-|$)/,
    // Installed with every theme, so one `shadcn init` on a theme makes an
    // app with the whole look: a component already on the page, and the
    // pixel font the components are sized for.
    registryDependencyNames: ["button", "fonts/geist-pixel"],
    // What the CLI prints after a theme installs: the next step.
    docs: (siteUrl) =>
      `pixel/cnlibs is set up: the theme, the pixel utilities, the Geist Pixel font and Button. Add more components with: npx shadcn@latest add ${siteUrl}/r/<name>.json (every one is listed at ${siteUrl}/docs/components).`,
    // Raw (unparsed) text of the same utilities, generated as a plain
    // importable string so the /theme page's "Manual" copy tab can show
    // them without the app itself needing a postcss dependency at runtime.
    manualCssModule: "apps/pixel/lib/generated/pixel-utilities.ts",
  },
  {
    name: "ascii",
    themesModule: "apps/ascii/registry/themes.ts",
    siteUrlModule: "apps/ascii/lib/site.ts",
    outputDir: "apps/ascii/public/r/themes",
    // ascii palettes carry their full cssVars (theme + light only) and the
    // shared base CSS (font-weight utilities, skeleton keyframes, base
    // layer) straight from the themes module — nothing is parsed out of
    // globals.css, the module mirrors it by hand.
    cssVarsExport: "themeCssVars",
    cssExport: "ASCII_THEME_CSS",
    // Scaffolding installs the frame primitives (components/ascii/
    // ascii-box.tsx, ascii-chars.tsx, lib/ascii.ts) — the modules every
    // ui component imports — plus Button, so `shadcn init` on a theme
    // scaffolds a project with something already on the page. The
    // primitives' files are bundled straight into each theme item (copied
    // from the standalone ascii-primitives item above), so `shadcn init`
    // writes them without having to resolve a second registry request.
    registryDependencyNames: ["button"],
    bundleItemFiles: ["ascii-primitives"],
    // A palette is the whole theme, so `shadcn init` starts from the item
    // alone instead of layering it over shadcn's default style; "utils"
    // (shadcn's own item for lib/utils.ts) is pulled in by name so cn()
    // still lands, since every component imports it.
    extends: "none",
    sharedRegistryDependencies: ["utils"],
    // npm packages every theme item installs up front. With extends:none
    // nothing comes from shadcn's default style, and the bundled primitives
    // don't import cva themselves — but nearly every ui component does, so
    // it ships with the scaffold rather than on the first `add`.
    dependencies: ["class-variance-authority"],
  },
];

// dither-kit charts, self-hosted here instead of the upstream tripwire.sh
// registry (see app/charts/page.tsx) so this repo's theme-aware palette.ts —
// the one that actually reads --chart-1..5 — is what `shadcn add` installs.
// Split mirrors upstream's own core/family structure: shared infra (scales,
// contexts, axes, tooltip, palette) in "core", chart-type-specific canvases
// and composable parts in each family, wired together via registryDependencies
// exactly like the theme items above do for "button".
const DITHER_KIT_REGISTRY = {
  name: "dither-kit",
  dir: "apps/pixel/components/dither-kit",
  outputDir: "apps/pixel/public/r/dither-kit",
  siteUrlModule: "apps/pixel/lib/site.ts",
  hookFiles: new Set(["use-chart-dimensions.ts"]),
  // d3-scale/d3-shape ship their types separately — anything resolved as a
  // dependency here that has a types package also needs it listed as a
  // devDependency, or a plain TS consumer fails to compile on "implicitly
  // has an 'any' type" for the untyped import.
  typesFor: {
    "d3-scale": "@types/d3-scale",
    "d3-shape": "@types/d3-shape",
  },
  core: [
    "lib.ts",
    "palette.ts",
    "scales.ts",
    "polar.ts",
    "dither-paint.ts",
    "use-chart-dimensions.ts",
    "chart-context.tsx",
    "common-context.tsx",
    "series-context.tsx",
    "polar-context.tsx",
    "cartesian-root.tsx",
    "polar-root.tsx",
    "grid.tsx",
    "reference-line.tsx",
    "x-axis.tsx",
    "y-axis.tsx",
    "dot.tsx",
    "legend.tsx",
    "block-legend.tsx",
    "tooltip.tsx",
  ],
  families: [
    {
      name: "area-chart",
      title: "Area & Line Chart",
      description:
        "Composable area/line dither chart, plus Sparkline for the decorative case.",
      files: [
        "area-chart.tsx",
        "area.tsx",
        "cartesian-canvas.tsx",
        "sparkline.tsx",
      ],
    },
    {
      name: "bar-chart",
      title: "Bar Chart",
      description: "Grouped, stacked, or percent-stacked dither bar chart.",
      files: ["bar-chart.tsx", "bar.tsx", "bar-canvas.tsx"],
    },
    {
      name: "pie-chart",
      title: "Pie Chart",
      description: "Donut or full-wedge dither pie chart.",
      files: ["pie-chart.tsx", "pie.tsx", "pie-canvas.tsx"],
    },
    {
      name: "radar-chart",
      title: "Radar Chart",
      description: "Composable dither radar chart.",
      files: [
        "radar-chart.tsx",
        "radar.tsx",
        "radar-canvas.tsx",
        "radar-frame.tsx",
      ],
    },
  ],
};

const FRAMEWORK_PACKAGES = new Set(["react", "react-dom", "next"]);
const TSX_EXTENSION = /\.tsx?$/;
const IMPORT_SPECIFIER = /from\s+["']([^"']+)["']/g;

function titleCase(kebab) {
  return kebab
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

// Each npm dependency is written with the version range its app is built
// and tested with (its package.json), e.g. "@tanstack/react-table@^8.21.3".
// A bare name installs the latest major, which can break a component written
// for an older one (react-table 9 broke DataTable's types).
const appPackageVersions = new Map();

function versionedDependencies(appDir, names) {
  if (!appPackageVersions.has(appDir)) {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(REPO_ROOT, appDir, "package.json"), "utf8")
    );
    appPackageVersions.set(appDir, {
      ...manifest.devDependencies,
      ...manifest.dependencies,
    });
  }
  const versions = appPackageVersions.get(appDir);
  return names.map((name) => {
    const range = versions[name];
    if (!range) {
      throw new Error(
        `${name} is imported by a registry file but isn't in ${appDir}/package.json`
      );
    }
    return `${name}@${range}`;
  });
}

const appDirOf = (relativeDir) => relativeDir.split("/").slice(0, 2).join("/");

function packageNameFromSpecifier(specifier) {
  const segments = specifier.split("/");
  if (specifier.startsWith("@")) {
    return segments.slice(0, 2).join("/");
  }
  return segments[0];
}

function extractImportSpecifiers(content) {
  const matches = content.matchAll(IMPORT_SPECIFIER);
  return [...matches].map((match) => match[1]);
}

function declValue(decl) {
  const value = decl.value.replace(/\s+/g, " ").trim();
  return decl.important ? `${value} !important` : value;
}

// Converts a postcss container's children into the nested plain-object shape
// the registry-item `css` field expects: declarations become prop/value
// pairs, rules and at-rules become nested objects keyed by their
// selector/prelude (e.g. "&::before", "@utility px-ring").
function cssNodeToObject(container) {
  const result = {};
  for (const child of container.nodes) {
    if (child.type === "decl") {
      result[child.prop] = declValue(child);
    } else if (child.type === "rule") {
      const selector = child.selector.replace(/\s+/g, " ").trim();
      result[selector] = cssNodeToObject(child);
    } else if (child.type === "atrule") {
      const key = child.params
        ? `@${child.name} ${child.params}`
        : `@${child.name}`;
      result[key] = cssNodeToObject(child);
    }
  }
  return result;
}

// Pulls a component's named `@utility` rules (and any `@keyframes` they rely
// on) out of the shared globals.css, in the same shape theme items use for
// their `css` field.
function extractComponentCss(cssRoot, { keyframes = [], utilities = [] }) {
  const css = {};
  cssRoot.walkAtRules("utility", (rule) => {
    if (utilities.includes(rule.params)) {
      css[`@utility ${rule.params}`] = cssNodeToObject(rule);
    }
  });
  cssRoot.walkAtRules("keyframes", (rule) => {
    if (keyframes.includes(rule.params)) {
      css[`@keyframes ${rule.params}`] = cssNodeToObject(rule);
    }
  });
  return css;
}

// "@/lib/ascii" may be lib/ascii.ts or lib/ascii.tsx — pick whichever
// exists (components are .tsx, pure modules .ts).
function resolveModuleFileName(dir, moduleName) {
  for (const extension of [".tsx", ".ts"]) {
    const candidate = `${moduleName}${extension}`;
    if (fs.existsSync(path.join(REPO_ROOT, dir, candidate))) {
      return candidate;
    }
  }
  throw new Error(`Cannot resolve ${moduleName} in ${dir}`);
}

const isPackageSpecifier = (specifier) =>
  !(specifier.startsWith(".") || specifier.startsWith("@/"));

function findAlias(library, specifier) {
  return library.aliases?.find((alias) => specifier.startsWith(alias.prefix));
}

// Walks the imports of one or more root files, bundling every local file
// they reach (ui siblings, hooks, aliased primitives) and collecting npm
// dependencies. Shared by the per-component ui items and the aliased
// extraItems.
function collectFiles(library, roots) {
  const files = new Map();
  const dependencies = new Set();

  function resolveLocalFile(relativePath, type, target) {
    if (files.has(relativePath)) {
      return;
    }
    const absolutePath = path.join(REPO_ROOT, relativePath);
    const content = fs.readFileSync(absolutePath, "utf8");
    files.set(relativePath, { path: relativePath, type, target });
    collectImports(content);
  }

  // "@/components/ascii/ascii-box" -> the file under that alias's dir,
  // bundled at the matching path in the consumer's project.
  function resolveAliasedFile(specifier) {
    const alias = findAlias(library, specifier);
    const moduleName = specifier.slice(alias.prefix.length);
    const resolvedName = resolveModuleFileName(alias.dir, moduleName);
    resolveLocalFile(
      `${alias.dir}/${resolvedName}`,
      alias.type,
      `${alias.target}${resolvedName}`
    );
  }

  function addPackageDependency(specifier) {
    const packageName = packageNameFromSpecifier(specifier);
    if (!FRAMEWORK_PACKAGES.has(packageName)) {
      dependencies.add(packageName);
    }
  }

  function collectImports(content) {
    for (const specifier of extractImportSpecifiers(content)) {
      // @/lib/utils is skipped on purpose: shadcn init always scaffolds
      // lib/utils.ts itself, so shipping our own copy through every
      // component's registry item is redundant.
      if (specifier.startsWith("@/components/ui/")) {
        const depName = specifier.replace("@/components/ui/", "");
        // No target: the CLI places ui and hook files by the project's own
        // aliases (components.json), so they land in src/ when it has one.
        resolveLocalFile(`${library.uiDir}/${depName}.tsx`, "registry:ui");
      } else if (specifier.startsWith("@/hooks/") && library.hooksDir) {
        const hookName = specifier.replace("@/hooks/", "");
        resolveLocalFile(`${library.hooksDir}/${hookName}.ts`, "registry:hook");
      } else if (specifier !== "@/lib/utils" && findAlias(library, specifier)) {
        resolveAliasedFile(specifier);
      } else if (isPackageSpecifier(specifier)) {
        addPackageDependency(specifier);
      }
    }
  }

  for (const root of roots) {
    if (typeof root === "string") {
      resolveAliasedFile(root);
    } else {
      resolveLocalFile(root.relativePath, root.type, root.target);
    }
  }

  return {
    files: [...files.values()],
    dependencies: versionedDependencies(
      appDirOf(library.uiDir),
      [...dependencies].sort()
    ),
  };
}

function buildItem(library, cssRoot, fileName) {
  const componentName = fileName.replace(TSX_EXTENSION, "");
  const roots = [
    {
      relativePath: `${library.uiDir}/${fileName}`,
      type: "registry:ui",
    },
    ...(library.extraLocalDependencies?.[componentName] ?? []).map(
      (depName) => ({
        relativePath: `${library.uiDir}/${depName}.tsx`,
        type: "registry:ui",
      })
    ),
  ];
  const { files, dependencies } = collectFiles(library, roots);

  const title = titleCase(componentName);
  const utilities = library.componentUtilities?.[componentName];
  const registryDependencies = library.utilitiesItem
    ? [`${LIBRARY_SITE_URLS[library.name]}/r/${library.utilitiesItem}.json`]
    : [];

  return {
    name: `${library.name}/${componentName}`,
    componentName,
    outputDir: library.outputDir,
    type: "registry:ui",
    title,
    description: `${title} component from the ${library.name} UI library.`,
    ...(dependencies.length > 0 ? { dependencies } : {}),
    ...(registryDependencies.length > 0 ? { registryDependencies } : {}),
    files,
    ...(utilities ? { css: extractComponentCss(cssRoot, utilities) } : {}),
  };
}

// An item whose roots are aliased (non-ui) modules — e.g. the ascii frame
// primitives — written to the library's outputDir under its own name.
function buildExtraItem(library, extra) {
  const { files, dependencies } = collectFiles(library, extra.entries);
  return {
    name: `${library.name}/${extra.name}`,
    componentName: extra.name,
    outputDir: library.outputDir,
    type: extra.type,
    title: extra.title,
    description: extra.description,
    ...(dependencies.length > 0 ? { dependencies } : {}),
    files,
  };
}

function parseCssFile(relativePath) {
  const cssPath = path.join(REPO_ROOT, relativePath);
  return postcss.parse(fs.readFileSync(cssPath, "utf8"));
}

// dither-kit files import each other by relative specifier ("./cartesian-root")
// rather than an "@/..." alias, and every non-relative specifier is a real npm
// package (there's no local hooks/ui dir to special-case) — so its dependency
// collection only needs the external-package half of collectImports above.
function collectDitherKitDependencies(ditherKitRegistry, fileNames) {
  const dependencies = new Set();
  for (const fileName of fileNames) {
    const absolutePath = path.join(REPO_ROOT, ditherKitRegistry.dir, fileName);
    const content = fs.readFileSync(absolutePath, "utf8");
    for (const specifier of extractImportSpecifiers(content)) {
      if (specifier.startsWith(".")) {
        continue;
      }
      const packageName = packageNameFromSpecifier(specifier);
      if (!FRAMEWORK_PACKAGES.has(packageName)) {
        dependencies.add(packageName);
      }
    }
  }
  return [...dependencies].sort();
}

function devDependenciesFor(ditherKitRegistry, dependencies) {
  const devDependencies = dependencies
    .map((name) => ditherKitRegistry.typesFor[name])
    .filter(Boolean);
  return versionedDependencies(
    appDirOf(ditherKitRegistry.dir),
    devDependencies.sort()
  );
}

function ditherKitFileType(ditherKitRegistry, fileName) {
  if (ditherKitRegistry.hookFiles.has(fileName)) {
    return "registry:hook";
  }
  return fileName.endsWith(".tsx") ? "registry:component" : "registry:lib";
}

// The target is relative to the project's components alias (shadcn 4.7 and
// later), so the files land together wherever that points:
// src/components/dither-kit/ in a Vite app, app/components/dither-kit/ in
// React Router, resources/js/components/dither-kit/ in Laravel. A plain
// relative target only learns about src/, so it missed React Router's app/;
// with no target the CLI places files by type, splitting them across lib/
// and hooks/ (and on Windows it drops the dither-kit/ folder), which breaks
// their "./" imports of each other.
function ditherKitFiles(ditherKitRegistry, fileNames) {
  return fileNames.map((fileName) => ({
    path: `${ditherKitRegistry.dir}/${fileName}`,
    type: ditherKitFileType(ditherKitRegistry, fileName),
    target: `@components/dither-kit/${fileName}`,
  }));
}

async function buildDitherKitItems(ditherKitRegistry) {
  const siteUrlModulePath = path.join(
    REPO_ROOT,
    ditherKitRegistry.siteUrlModule
  );
  const { SITE_URL } = await import(pathToFileURL(siteUrlModulePath).href);
  const registryBase = `${SITE_URL}/r/${ditherKitRegistry.outputDir.split("/").at(-1)}`;

  const coreDependencies = collectDitherKitDependencies(
    ditherKitRegistry,
    ditherKitRegistry.core
  );
  const coreItem = {
    dependencies: versionedDependencies(
      appDirOf(ditherKitRegistry.dir),
      coreDependencies
    ),
    description:
      "Shared scales, contexts, axes, tooltip, and the theme-aware color palette every dither-kit chart depends on.",
    devDependencies: devDependenciesFor(ditherKitRegistry, coreDependencies),
    files: ditherKitFiles(ditherKitRegistry, ditherKitRegistry.core),
    name: `${ditherKitRegistry.name}/core`,
    slug: "core",
    title: "Dither Kit Core",
    type: "registry:component",
  };

  const familyItems = ditherKitRegistry.families.map((family) => {
    const dependencies = collectDitherKitDependencies(
      ditherKitRegistry,
      family.files
    );
    return {
      dependencies: versionedDependencies(
        appDirOf(ditherKitRegistry.dir),
        dependencies
      ),
      description: family.description,
      devDependencies: devDependenciesFor(ditherKitRegistry, dependencies),
      files: ditherKitFiles(ditherKitRegistry, family.files),
      name: `${ditherKitRegistry.name}/${family.name}`,
      registryDependencies: [`${registryBase}/core.json`],
      slug: family.name,
      title: family.title,
      type: "registry:component",
    };
  });

  const allItem = {
    description:
      "Every dither-kit chart family, plus the shared core, installed together.",
    name: `${ditherKitRegistry.name}/${ditherKitRegistry.name}`,
    registryDependencies: [
      `${registryBase}/core.json`,
      ...ditherKitRegistry.families.map(
        (family) => `${registryBase}/${family.name}.json`
      ),
    ],
    slug: ditherKitRegistry.name,
    title: "All Dither Kit Charts",
    type: "registry:component",
  };

  return [coreItem, ...familyItems, allItem];
}

const LIBRARY_SITE_URLS = Object.fromEntries(
  await Promise.all(
    LIBRARIES.filter((library) => library.siteUrlModule).map(
      async (library) => [
        library.name,
        (
          await import(
            pathToFileURL(path.join(REPO_ROOT, library.siteUrlModule)).href
          )
        ).SITE_URL,
      ]
    )
  )
);

const builtItems = LIBRARIES.flatMap((library) => {
  const uiDirAbsolute = path.join(REPO_ROOT, library.uiDir);
  const fileNames = fs
    .readdirSync(uiDirAbsolute)
    .filter((name) => name.endsWith(".tsx"))
    .sort();
  const cssRoot = library.utilitiesSource
    ? parseCssFile(library.utilitiesSource)
    : null;
  return [
    ...fileNames.map((fileName) => buildItem(library, cssRoot, fileName)),
    ...(library.extraItems ?? []).map((extra) =>
      buildExtraItem(library, extra)
    ),
  ];
});

// Top-level rules the utilities read, shipped with them: the @supports block
// declaring --pxd-round (the rounded pixel size every px utility's --pxd
// uses). It's a top-level rule rather than a @supports inside each utility
// because the shadcn CLI appended another copy of a nested @supports every
// time an item was added again; a top-level one it merges.
function isSharedUtilityRule(node) {
  if (node.type !== "atrule" || node.name !== "supports") {
    return false;
  }
  let declaresRound = false;
  node.walkDecls("--pxd-round", () => {
    declaresRound = true;
  });
  return declaresRound;
}

function buildUtilitiesCss(themeRegistry) {
  const root = parseCssFile(themeRegistry.utilitiesSource);
  const css = {};
  for (const node of root.nodes) {
    if (isSharedUtilityRule(node)) {
      css[`@supports ${node.params}`] = cssNodeToObject(node);
    }
  }
  root.walkAtRules("utility", (rule) => {
    if (themeRegistry.utilityNamePattern.test(rule.params)) {
      css[`@utility ${rule.params}`] = cssNodeToObject(rule);
    }
  });
  return css;
}

// Same matching rules as buildUtilitiesCss, but joins their original
// (unparsed) source text instead of converting to the registry-item object
// shape — for contexts that just want to display/copy real CSS.
function buildUtilitiesCssText(themeRegistry) {
  const root = parseCssFile(themeRegistry.utilitiesSource);
  const rules = root.nodes
    .filter((node) => isSharedUtilityRule(node))
    .map((node) => node.toString());
  root.walkAtRules("utility", (rule) => {
    if (themeRegistry.utilityNamePattern.test(rule.params)) {
      rules.push(rule.toString());
    }
  });
  return rules.join("\n\n");
}

function writeGeneratedModule(relativePath, exportName, value) {
  const absolutePath = path.join(REPO_ROOT, relativePath);
  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  const content = `// Auto-generated by scripts/generate-registry.mjs — do not edit by hand.\nexport const ${exportName} = ${JSON.stringify(value)};\n`;
  fs.writeFileSync(absolutePath, content);
  console.log(`Wrote ${relativePath}`);
}

// `pnpm registry:test` (optionally `--test=<slug>`): write a single scratch
// registry:style item (one theme's colors, wired to the local button)
// instead of the full registry, so `shadcn add`/`init` can be tried end to
// end against an in-progress component without regenerating (and having to
// remember not to commit) all 40+ real theme files. Not part of the
// published registry — gitignored.
async function writeTestRegistryItem(themeRegistry) {
  const modulePath = path.join(REPO_ROOT, themeRegistry.themesModule);
  const { THEMES } = await import(pathToFileURL(modulePath).href);
  const theme = THEMES.find((t) => t.slug === TEST_REGISTRY_SLUG);
  if (!theme) {
    console.error(
      `No theme named "${TEST_REGISTRY_SLUG}". Available slugs: ${THEMES.map((t) => t.slug).join(", ")}`
    );
    process.exit(1);
  }
  const siteUrlModulePath = path.join(REPO_ROOT, themeRegistry.siteUrlModule);
  const { SITE_URL } = await import(pathToFileURL(siteUrlModulePath).href);
  const css = buildUtilitiesCss(themeRegistry);
  const registryDependencies = themeRegistry.registryDependencyNames.map(
    (name) => `${SITE_URL}/r/${name}.json`
  );

  const compiled = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "test-registry",
    type: "registry:style",
    title: `${theme.title} (local test)`,
    description:
      "Scratch registry item for testing registryDependencies against the local dev server. Not part of the published registry — regenerate with `pnpm registry:test`, don't commit it.",
    registryDependencies,
    cssVars: theme.cssVars,
    css,
  };

  const outPath = path.join(
    REPO_ROOT,
    "apps/pixel/public/r/test-registry.json"
  );
  fs.writeFileSync(outPath, `${JSON.stringify(compiled, null, 2)}\n`);
  console.log(`Wrote ${path.relative(REPO_ROOT, outPath)}`);
  console.log(`Try: npx shadcn add ${SITE_URL}/r/test-registry.json`);
}

if (TEST_REGISTRY_FLAG) {
  await writeTestRegistryItem(THEME_REGISTRIES[0]);
  process.exit(0);
}

// `pnpm registry:test:charts` (optionally `--test-chart=<family>`, default
// "area-chart"): write a single scratch dither-kit item — core, one chart
// family, or the combined "dither-kit" bundle — with its registryDependencies
// pointed at the local dev server. Mirrors writeTestRegistryItem above but
// for dither-kit instead of themes. Not part of the published registry —
// gitignored.
async function writeTestChartRegistryItem(ditherKitRegistry, slug) {
  const items = await buildDitherKitItems(ditherKitRegistry);
  const item = items.find((candidate) => candidate.slug === slug);
  if (!item) {
    console.error(
      `No dither-kit item named "${slug}". Available: ${items.map((candidate) => candidate.slug).join(", ")}`
    );
    process.exit(1);
  }

  const siteUrlModulePath = path.join(
    REPO_ROOT,
    ditherKitRegistry.siteUrlModule
  );
  const { SITE_URL } = await import(pathToFileURL(siteUrlModulePath).href);

  const compiled = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "test-registry",
    type: item.type,
    title: `${item.title} (local test)`,
    description:
      "Scratch dither-kit item for testing registryDependencies against the local dev server. Not part of the published registry — regenerate with `pnpm registry:test:charts`, don't commit it.",
    ...(item.dependencies ? { dependencies: item.dependencies } : {}),
    ...(item.devDependencies?.length
      ? { devDependencies: item.devDependencies }
      : {}),
    ...(item.registryDependencies
      ? { registryDependencies: item.registryDependencies }
      : {}),
    ...(item.files
      ? {
          files: item.files.map((file) => ({
            path: file.path,
            content: readSource(path.join(REPO_ROOT, file.path)),
            type: file.type,
            target: file.target,
          })),
        }
      : {}),
  };

  const outPath = path.join(
    REPO_ROOT,
    ditherKitRegistry.outputDir,
    "test-registry.json"
  );
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(compiled, null, 2)}\n`);
  console.log(`Wrote ${path.relative(REPO_ROOT, outPath)}`);
  console.log(
    `Try: npx shadcn add ${SITE_URL}/r/dither-kit/test-registry.json`
  );
}

if (TEST_CHART_FLAG) {
  await writeTestChartRegistryItem(DITHER_KIT_REGISTRY, TEST_CHART_FAMILY);
  process.exit(0);
}

async function buildThemeItems(themeRegistry) {
  const modulePath = path.join(REPO_ROOT, themeRegistry.themesModule);
  const { THEMES } = await import(pathToFileURL(modulePath).href);
  const siteUrlModulePath = path.join(REPO_ROOT, themeRegistry.siteUrlModule);
  const { SITE_URL } = await import(pathToFileURL(siteUrlModulePath).href);
  const themesModule = await import(pathToFileURL(modulePath).href);
  const css = themeRegistry.cssExport
    ? themesModule[themeRegistry.cssExport]
    : buildUtilitiesCss(themeRegistry);
  const cssVarsFor = themeRegistry.cssVarsExport
    ? themesModule[themeRegistry.cssVarsExport]
    : (theme) => theme.cssVars;
  // Bare names resolve against shadcn's own registry ("utils"); this
  // library's items are addressed by URL.
  const registryDependencies = [
    ...(themeRegistry.sharedRegistryDependencies ?? []),
    ...themeRegistry.registryDependencyNames.map(
      (name) => `${SITE_URL}/r/${name}.json`
    ),
  ];
  // Files of already-built library items to ship inside every theme.
  const files = (themeRegistry.bundleItemFiles ?? []).flatMap((name) => {
    const item = builtItems.find(
      (built) => built.name === `${themeRegistry.name}/${name}`
    );
    if (!item) {
      throw new Error(
        `bundleItemFiles: no built item named ${themeRegistry.name}/${name}`
      );
    }
    return item.files;
  });
  if (themeRegistry.manualCssModule) {
    writeGeneratedModule(
      themeRegistry.manualCssModule,
      "PIXEL_UTILITIES_CSS",
      buildUtilitiesCssText(themeRegistry)
    );
  }
  return THEMES.map((theme) => ({
    name: `${themeRegistry.name}/themes/${theme.slug}`,
    slug: theme.slug,
    outputDir: themeRegistry.outputDir,
    type: "registry:style",
    title: theme.title,
    description: theme.description,
    ...(themeRegistry.extends ? { extends: themeRegistry.extends } : {}),
    ...(themeRegistry.dependencies
      ? {
          dependencies: versionedDependencies(
            appDirOf(themeRegistry.outputDir),
            themeRegistry.dependencies
          ),
        }
      : {}),
    ...(registryDependencies.length > 0 ? { registryDependencies } : {}),
    ...(themeRegistry.docs ? { docs: themeRegistry.docs(SITE_URL) } : {}),
    ...(files.length > 0 ? { files } : {}),
    cssVars: cssVarsFor(theme),
    css,
  }));
}

// `pnpm registry:test:ascii`: one scratch ascii palette item with Button as a
// registryDependency on the local dev server (SITE_URL resolves to it under
// this flag), so `shadcn init <url>` scaffolds tokens + primitives + Button
// entirely from localhost. Not part of the published registry — gitignored.
async function writeAsciiTestRegistryItem() {
  const themeRegistry = THEME_REGISTRIES.find((r) => r.name === "ascii");
  const themeItems = await buildThemeItems(themeRegistry);
  const theme = themeItems.find((t) => t.slug === TEST_ASCII_SLUG);
  if (!theme) {
    console.error(
      `No ascii theme named "${TEST_ASCII_SLUG}". Available slugs: ${themeItems.map((t) => t.slug).join(", ")}`
    );
    process.exit(1);
  }
  const siteUrlModulePath = path.join(REPO_ROOT, themeRegistry.siteUrlModule);
  const { SITE_URL } = await import(pathToFileURL(siteUrlModulePath).href);
  const { name, slug, outputDir, files: bundled = [], ...rest } = theme;
  const compiled = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "test-registry",
    // `extends: "none"` and the "utils" dependency come with the theme.
    ...rest,
    title: `${theme.title} (local test)`,
    description:
      "Scratch ascii palette for testing scaffolding against the local dev server: the real theme item plus Button as a registryDependency. Not part of the published registry — regenerate with `pnpm registry:test:ascii`, don't commit it.",
    registryDependencies: ["utils", `${SITE_URL}/r/button.json`],
    // The published writer inlines each file's source at write time; this
    // early exit skips that step, so do it here.
    files: bundled.map((file) => ({
      ...file,
      content: readSource(path.join(REPO_ROOT, file.path)),
    })),
  };
  const outPath = path.join(
    REPO_ROOT,
    "apps/ascii/public/r/test-registry.json"
  );
  fs.writeFileSync(
    outPath,
    `${JSON.stringify(compiled, null, 2)}
`
  );
  console.log(`Wrote ${path.relative(REPO_ROOT, outPath)}`);
  console.log(`Try: npx shadcn init ${SITE_URL}/r/test-registry.json`);
}

if (TEST_ASCII_FLAG) {
  await writeAsciiTestRegistryItem();
  process.exit(0);
}

const builtThemeItems = (
  await Promise.all(THEME_REGISTRIES.map(buildThemeItems))
).flat();

const builtDitherKitItems = await buildDitherKitItems(DITHER_KIT_REGISTRY);

// Optional add-on items that are plain data (no files, no parsed CSS),
// written straight from their module. ui-scale: the --ui-scale variable that
// sizes every component, opt-in via `shadcn add .../r/ui-scale.json`.
const ADDON_ITEMS = [
  {
    module: "apps/pixel/registry/ui-scale.ts",
    exportName: "UI_SCALE_ITEM",
    library: "pixel",
    outputDir: "apps/pixel/public/r",
  },
];
const builtAddonItems = await Promise.all(
  ADDON_ITEMS.map(async ({ module, exportName, library, outputDir }) => {
    const item = (
      await import(pathToFileURL(path.join(REPO_ROOT, module)).href)
    )[exportName];
    return {
      ...item,
      name: `${library}/${item.name}`,
      slug: item.name,
      outputDir,
    };
  })
);

// pixel-utilities: the px-* utilities alone (what every theme ships, without
// colors), the registry dependency of every pixel component.
const pixelThemeRegistry = THEME_REGISTRIES.find((r) => r.name === "pixel");
builtAddonItems.push({
  name: "pixel/pixel-utilities",
  slug: "pixel-utilities",
  outputDir: "apps/pixel/public/r",
  type: "registry:style",
  title: "Pixel utilities",
  description:
    "The px-* utilities every pixel/cnlibs component is drawn with: pixel corners (px-rounded-*), borders (px-border-*), focus rings (px-ring), lines, padding and link underlines. Installed with any component or theme.",
  css: buildUtilitiesCss(pixelThemeRegistry),
});

const items = [
  ...builtItems.map(({ componentName, outputDir, ...item }) => item),
  // `css` is identical across every theme (it's the shared pixel-corner
  // utility set, not theme-specific data) and large enough to blow past
  // lint's file-size cap when inlined 40+ times, so the manifest omits it
  // the same way it omits `files[].content` for UI items — the full payload
  // still ships in each theme's own public/r/themes/{slug}.json.
  ...builtThemeItems.map(({ slug, outputDir, css, ...item }) => item),
  ...builtDitherKitItems.map(({ slug, ...item }) => item),
  ...builtAddonItems.map(({ slug, outputDir, css, ...item }) =>
    slug === "pixel-utilities" ? item : { ...item, ...(css ? { css } : {}) }
  ),
];

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "cnlibs",
  homepage: "https://github.com/ekmas/cnlibs",
  items,
};

fs.writeFileSync(
  path.join(REPO_ROOT, "registry.json"),
  `${JSON.stringify(registry, null, 2)}\n`
);

console.log(`Wrote ${items.length} item(s) to registry.json`);

for (const library of LIBRARIES) {
  fs.mkdirSync(path.join(REPO_ROOT, library.outputDir), { recursive: true });
}

for (const item of builtItems) {
  const compiled = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.componentName,
    type: item.type,
    title: item.title,
    description: item.description,
    ...(item.dependencies ? { dependencies: item.dependencies } : {}),
    ...(item.registryDependencies
      ? { registryDependencies: item.registryDependencies }
      : {}),
    files: item.files.map((file) => ({
      path: file.path,
      content: readSource(path.join(REPO_ROOT, file.path)),
      type: file.type,
      target: file.target,
    })),
    ...(item.css ? { css: item.css } : {}),
  };
  fs.writeFileSync(
    path.join(REPO_ROOT, item.outputDir, `${item.componentName}.json`),
    `${JSON.stringify(compiled, null, 2)}\n`
  );
}

for (const library of LIBRARIES) {
  const count = builtItems.filter(
    (item) => item.outputDir === library.outputDir
  ).length;
  console.log(`Built ${count} item(s) into ${library.outputDir}`);
}

for (const { slug, outputDir, name, ...item } of builtAddonItems) {
  fs.writeFileSync(
    path.join(REPO_ROOT, outputDir, `${slug}.json`),
    `${JSON.stringify(
      {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name: slug,
        ...item,
      },
      null,
      2
    )}
`
  );
  console.log(`Built ${slug} into ${outputDir}`);
}

for (const item of builtThemeItems) {
  const dir = path.join(REPO_ROOT, item.outputDir);
  fs.mkdirSync(dir, { recursive: true });
  const compiled = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.slug,
    type: item.type,
    title: item.title,
    description: item.description,
    ...(item.extends ? { extends: item.extends } : {}),
    ...(item.dependencies ? { dependencies: item.dependencies } : {}),
    ...(item.registryDependencies
      ? { registryDependencies: item.registryDependencies }
      : {}),
    ...(item.docs ? { docs: item.docs } : {}),
    ...(item.files
      ? {
          files: item.files.map((file) => ({
            path: file.path,
            content: readSource(path.join(REPO_ROOT, file.path)),
            type: file.type,
            target: file.target,
          })),
        }
      : {}),
    cssVars: item.cssVars,
    css: item.css,
  };
  fs.writeFileSync(
    path.join(dir, `${item.slug}.json`),
    `${JSON.stringify(compiled, null, 2)}\n`
  );
}

for (const themeRegistry of THEME_REGISTRIES) {
  const count = builtThemeItems.filter(
    (item) => item.outputDir === themeRegistry.outputDir
  ).length;
  console.log(`Built ${count} theme(s) into ${themeRegistry.outputDir}`);
}

const DITHER_KIT_OUTPUT_DIR = path.join(
  REPO_ROOT,
  DITHER_KIT_REGISTRY.outputDir
);
fs.mkdirSync(DITHER_KIT_OUTPUT_DIR, { recursive: true });

for (const item of builtDitherKitItems) {
  const compiled = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.slug,
    type: item.type,
    title: item.title,
    description: item.description,
    ...(item.dependencies ? { dependencies: item.dependencies } : {}),
    ...(item.devDependencies?.length
      ? { devDependencies: item.devDependencies }
      : {}),
    ...(item.registryDependencies
      ? { registryDependencies: item.registryDependencies }
      : {}),
    ...(item.files
      ? {
          files: item.files.map((file) => ({
            path: file.path,
            content: readSource(path.join(REPO_ROOT, file.path)),
            type: file.type,
            target: file.target,
          })),
        }
      : {}),
  };
  fs.writeFileSync(
    path.join(DITHER_KIT_OUTPUT_DIR, `${item.slug}.json`),
    `${JSON.stringify(compiled, null, 2)}\n`
  );
}

console.log(
  `Built ${builtDitherKitItems.length} item(s) into ${DITHER_KIT_REGISTRY.outputDir}`
);
