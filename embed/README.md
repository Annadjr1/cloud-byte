# The Build: use it on another website

Paste everything in `snippet.html` into your other site's page, where you want the animation to appear.
The frames, script and styles all load from https://annadjr1.github.io/cloud-byte/, so nothing else needs uploading.

- Live test page: https://annadjr1.github.io/cloud-byte/embed/
- The "BOOK YOUR BUILD →" button links to `#contact`; change its `href` to your page's contact section or a WhatsApp link.
- The section is 1300vh tall (13 screens of scrolling). Leave it outside any box with `overflow:hidden`, or the pinning stops working.
- If your site has no fixed header, move the title up: `<section id="assembly" style="--asm-top:40px" ...>`.
- Only one copy per page (it uses the ids `assembly`, `asmVideo` and so on).

# The rolling showroom: use it on another website

Paste everything in `showroom-snippet.html` into your other site's page.

- Live test page: https://annadjr1.github.io/cloud-byte/embed/showroom.html
- "VIEW BUILD →" goes to `data-link` on the `<section id="cb-hero">` tag (default `#contact`).
  Use `{name}` to pass the PC's name, e.g. `data-link="https://wa.me/91XXXXXXXXXX?text=I'm%20interested%20in%20{name}"`,
  and add `data-new-tab` to open it in a new tab.
- The section is about 4 screens of scrolling. Leave it outside any box with `overflow:hidden`.
- If your site has no fixed header, move the text up: `style="--cb-top:12vh"` on the section tag.
- The PCs, prices and specs live in `embed/showroom.js` (the `PCS` list at the top).
