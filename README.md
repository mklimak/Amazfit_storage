# MK Amazfit storage 1

A storage overview app for the Amazfit Active 2 NFC (Square), Zepp OS 3.0+.

## Features

- free space and total capacity
- a colour bar showing how the memory is split
- space used by the system, apps, watch faces and music (plus "Other" if something is left over)
- English (default) and Slovak, switched by the button at the bottom; the choice is remembered
- a full-screen widget (swipe from the watch face) with the free space and the bar; "Details" opens the app

The data comes from `getDiskInfo` in `@zos/device`. Zepp OS apps cannot browse the folders of the whole watch, so this is an overview, not a file manager.

## Status

Version 1.0.0 and the widget added in 1.2.0 were verified on a real watch.

## Install

With [Zeus CLI](https://docs.zepp.com/docs/guides/tools/cli/) and Developer Mode enabled in the Zepp app:

    zeus preview

## Tests

    node --test test/disk.test.mjs test/i18n.test.mjs

## License

[MIT](LICENSE)
