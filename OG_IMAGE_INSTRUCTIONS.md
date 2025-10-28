# Social Preview Image Instructions

An SVG template has been created at `public/og-image.svg` for your social media preview image.

## Convert SVG to PNG (1200x630px)

You need to convert the SVG to PNG format for optimal compatibility with social media platforms.

### Option 1: Online Converter
1. Go to https://svgtopng.com/ or https://cloudconvert.com/svg-to-png
2. Upload `public/og-image.svg`
3. Set dimensions to 1200x630 pixels
4. Download and save as `public/og-image.png`

### Option 2: Using ImageMagick (Command Line)
```bash
magick convert -background none -resize 1200x630 public/og-image.svg public/og-image.png
```

### Option 3: Using Inkscape (Command Line)
```bash
inkscape public/og-image.svg --export-type=png --export-filename=public/og-image.png -w 1200 -h 630
```

### Option 4: Design Tool
1. Open the SVG in Figma, Adobe Illustrator, or any design tool
2. Customize with your actual Riddle logo if available
3. Export as PNG at 1200x630 pixels
4. Save as `public/og-image.png`

## Recommendations
- Use the actual Riddle Esports logo in the design if available
- Consider adding team photos or championship moments
- Ensure text is readable at small sizes (when shared on social media)
- Test the image on different platforms using their debuggers:
  - Facebook: https://developers.facebook.com/tools/debug/
  - Twitter/X: https://cards-dev.twitter.com/validator
  - LinkedIn: https://www.linkedin.com/post-inspector/

## Current Status
The metadata is configured to use `/og-image.png`. Once you create this file, all social media previews will work correctly.
