import opentype, { Font } from "opentype.js"

export async function loadOpenTypeFonts(fontsPathsToLoad: Record<string, string>, fontsOut: Record<string, Font> = {}) {
  const loadPromises = Object.entries(fontsPathsToLoad).map(async ([family, fpath]) => {
    const key = family.toLowerCase()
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
