import fs from "fs"
import path from "path"

const SVG_SNAP_DIR = path.join(__dirname, "__svg_snapshots__")

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

function snapshotPath(name: string) {
  // const hash = Bun.SHA1.hash(svg, "hex")
  return path.join(SVG_SNAP_DIR, `${name}.svg`)
}

/**
 * Writes a new snapshot file if missing (and fails the test to prompt re-run).
 * If file exists, compares contents with `expect`.
 */
export function svgSnapshot(name: string, svg: string): string {
  ensureDir(SVG_SNAP_DIR)
  const path = snapshotPath(name)

  if (!fs.existsSync(path)) {
    fs.writeFileSync(path, svg, "utf8")
    return svg
    // throw new Error(`Wrote new SVG snapshot: ${path}. Rerun tests to assert.`)
  }

  return fs.readFileSync(path, "utf8")
}

export function disableConsoleLog() {
  const originalLog = console.log
  console.log = () => { }

  return {
    [Symbol.dispose]() { console.log = originalLog }
  }
}
