import type { MermaidConfig } from "mermaid"
import { injectDOMPointPolyfill, injectSvgBBoxPolyfill, SvgBBox } from "svg-bbox-polyfill"

import { injectDOMCanvasPolyfill } from "@/canvas"
import { injectDOMPolyfill } from "@/dom"
import { loadOpenTypeFonts } from "@/font-load"

export { injectDOMCanvasPolyfill } from "@/canvas"
export { injectDOMPolyfill } from "@/dom"
export { loadOpenTypeFonts } from "@/font-load"


/**
 * Adds support for rendering Mermaid to SVG without Browser (or Headless Browser). Injects necessary polyfills.
 * 
 * @param fontsPathsToLoad - A record of font family names to font file paths to load for SVG text measurement. Mermaid has lots of text, so loading fonts is unfortunately required.
 */
export async function injectMermaidSVGPolyfills(context: typeof globalThis, fontsPathsToLoad: Record<string, string>) {
  // Register fonts for SVG BBox Polyfill.
  // SvgBBox.fonts = await loadFonts(fontsPathsToLoad)
  Object.assign(SvgBBox.fonts, await loadOpenTypeFonts(fontsPathsToLoad))

  injectDOMPolyfill(context)
  injectDOMCanvasPolyfill(context)
  injectDOMPointPolyfill(context)
  injectSvgBBoxPolyfill(context)
}

/**
 * This config is a quick settings recommendation for Mermaid.js to work well in most scenarios.
 */
export const RECOMMENDED_MERMAID_CONFIG = (context: typeof globalThis) => ({
  startOnLoad: false,
  wrap: true,
  markdownAutoWrap: true,
  securityLevel: "loose",
  htmlLabels: false,
  flowchart: { htmlLabels: false },
  gantt: {
    barGap: 15,
    useWidth: context.window.innerWidth
  }
}) satisfies MermaidConfig
