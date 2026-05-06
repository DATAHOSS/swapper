# swapper

Version: 1.0.1  
Author: djred

swapper is a Chrome extension that swaps the current text in the Facebook search box with the current text in an open Facebook status update composer.

## Install For Testing

1. Open Chrome and go to `chrome://extensions`.
2. Enable Developer mode.
3. Choose **Load unpacked** and select this `swapper` folder.
4. Open Facebook.
5. Type in the Facebook search box.
6. Open the status update composer and type text there.
7. Click the extension toolbar button to swap the two text values.

The status composer needs to be open when you click the toolbar button because Facebook creates that editor dynamically.

## Package For Chrome

Run:

```sh
npm run package
```

The packaged extension zip will be created in `dist/`. Upload that zip to the Chrome Web Store Developer Dashboard, or keep using the folder directly with Chrome's **Load unpacked** option.

## Files

- `manifest.json`: Chrome Manifest V3 extension metadata.
- `src/background.js`: Handles the toolbar button click.
- `src/content.js`: Finds the Facebook search field and status composer, then swaps text.
- `scripts/package.sh`: Creates a distributable Chrome extension zip.
