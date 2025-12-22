# Fonts

## Quick Setup

```js
import { injectMermaidSVGPolyfills } from "mermaid-svg-native"

import OpenSansTTF from "mermaid-svg-native/fonts/open-sans.ttf"
import TrebuchetMsTTF from "mermaid-svg-native/fonts/trebuchet-ms.ttf"

await injectMermaidSVGPolyfills(globalThis, {
  default: OpenSansTTF, // Set Open Sans as the default font.
  "trebuchet ms": TrebuchetMsTTF, // Provide Trebuchet MS font as well.
})
```

## Custom Fonts

You can define fonts using `default` like this:

```js
import path from "path"
import { injectMermaidSVGPolyfills } from "mermaid-svg-native"

await injectMermaidSVGPolyfills(globalThis, {
  default: path.join(__dirname, "./fonts", "Open_Sans", "OpenSans-VariableFont_wdth,wght.ttf"),
  "trebuchet ms": path.join(__dirname, "./fonts", "trebuchetms.ttf"),
})
```

Or define each font that is being used by Mermaid:

```js
import path from "path"
import { injectMermaidSVGPolyfills } from "mermaid-svg-native"

await injectMermaidSVGPolyfills(globalThis, {
  "trebuchet ms": path.join(__dirname, "./fonts", "trebuchetms.ttf"),
  "sans-serif": path.join(__dirname, "../../fonts", "Open_Sans", "OpenSans-VariableFont_wdth,wght.ttf"),
  "open sans": path.join(__dirname, "../../fonts", "Open_Sans", "OpenSans-VariableFont_wdth,wght.ttf"),
})
```
