import { createCanvas } from "canvas"

export function injectDOMCanvasPolyfill(context: typeof globalThis) {
  const oldCreateElement = context.document.createElement.bind(context.document)
  context.document.createElement = <K extends "canvas">(tagName: K, options?: any) => {
    const element = oldCreateElement(tagName, options)

    if (tagName.toLowerCase() === "canvas") {
      // Backing surface from node-canvas
      let canvas = createCanvas(300, 150)

      // Width / height as DOM attributes
      Object.defineProperty(element, "width", {
        get: () => canvas.width,
        set: (w) => { canvas = createCanvas(w, canvas.height) },
      })

      Object.defineProperty(element, "height", {
        get: () => canvas.height,
        set: (h) => { canvas = createCanvas(canvas.width, h) },
      })

      // Canvas API methods
      element.getContext = (type, opts) => {
        if (type !== "2d") throw new TypeError("Current Canvas API polyfill supports only 2D context")

        return canvas.getContext("2d", opts) as never
      }
      // @ts-expect-error rest params.
      element.toDataURL = (...args) => canvas.toDataURL(...args)
      // @ts-expect-error rest params.
      element.toBuffer = (...args) => canvas.toBuffer(...args)
      element.toString = () => "[object HTMLCanvasElement]"

      return element
    }

    return element
  }
}
