import AppKit
import Foundation

guard CommandLine.arguments.count == 5 else {
  fputs("Usage: render-svg <input.svg> <output.png> <width> <height>\n", stderr)
  exit(64)
}

let inputURL = URL(fileURLWithPath: CommandLine.arguments[1])
let outputURL = URL(fileURLWithPath: CommandLine.arguments[2])

guard
  let width = Int(CommandLine.arguments[3]),
  let height = Int(CommandLine.arguments[4]),
  width > 0,
  height > 0
else {
  fputs("Width and height must be positive integers.\n", stderr)
  exit(64)
}

guard let source = NSImage(contentsOf: inputURL) else {
  fputs("Unable to load SVG: \(inputURL.path)\n", stderr)
  exit(65)
}

guard let bitmap = NSBitmapImageRep(
  bitmapDataPlanes: nil,
  pixelsWide: width,
  pixelsHigh: height,
  bitsPerSample: 8,
  samplesPerPixel: 4,
  hasAlpha: true,
  isPlanar: false,
  colorSpaceName: .deviceRGB,
  bytesPerRow: 0,
  bitsPerPixel: 0
) else {
  fputs("Unable to allocate bitmap.\n", stderr)
  exit(70)
}

bitmap.size = NSSize(width: width, height: height)
NSGraphicsContext.saveGraphicsState()
guard let context = NSGraphicsContext(bitmapImageRep: bitmap) else {
  fputs("Unable to create graphics context.\n", stderr)
  exit(70)
}
NSGraphicsContext.current = context
context.imageInterpolation = .high
source.draw(
  in: NSRect(x: 0, y: 0, width: width, height: height),
  from: .zero,
  operation: .copy,
  fraction: 1.0,
  respectFlipped: true,
  hints: [.interpolation: NSImageInterpolation.high]
)
context.flushGraphics()
NSGraphicsContext.restoreGraphicsState()

guard let png = bitmap.representation(using: .png, properties: [:]) else {
  fputs("Unable to encode PNG.\n", stderr)
  exit(70)
}

try png.write(to: outputURL, options: .atomic)
