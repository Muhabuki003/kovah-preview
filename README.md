# Kovah preview

The pages are built from Buki's Claude Design canvas. `assets/` holds his original photos and clips, named by design ID.

- `photo-map.json` is the source of truth for photos: page -> colour -> slot -> file. Slot numbers restart at 1 for every colour.
- Do not refill photos from Shopify by position. Shopify keeps one list per product, in a different order from the design, so matching by number scrambles the galleries.
- Do not run `apply_binding.py`, `apply_static.py` or `apply_catalog.py` over these pages. They replace the photos, switch off the clips and shift the homepage cards by one.
- To change a photo, change its file in `assets/` or its entry on the page.

## Phone layout

`mobile.css` holds the phone and tablet rules for every page, and each page's header has a `kv-menu` phone menu. Keep the viewport tag and the `mobile.css` link in every page's `<head>`. The pages are now edited here directly, so do not regenerate them from the design export.
