// import fs from "fs"
import opentype, { Font } from "opentype.js"

export async function loadOpentypeFonts(fontsPathsToLoad: Record<string, string>, fontsOut: Record<string, Font> = {}) {
  const loadPromises = Object.entries(fontsPathsToLoad).map(async ([family, fpath]) => {
    const key = family.toLowerCase()
    // if (!fs.existsSync(fpath)) {
    //   fontsOut[key] = fontsOut.default
    //   console.error(`Font file for "${family}" not found at: ${fpath}. Using fallback heuristics.`)
    //   return
    // }
    try {
      const font = await opentype.load(fpath) // returns opentype.Font
      fontsOut[key] = font
    } catch (error) {
      if (error instanceof Error === false) throw error

      fontsOut[key] = fontsOut.default
      console.warn(`Failed to load font for "${family}": ${error.message}`)
    }
  })
  await Promise.all(loadPromises)

  return fontsOut
}
