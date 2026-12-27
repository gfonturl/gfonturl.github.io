function toGFontURL(name, wghts) { return `https://fonts.googleapis.com/css2?family=${name.split(' ').join('+')}:wght@${wghts}&display=swap`; }; function importGFontURL(name, wghts) { const href = `https://fonts.googleapis.com/css2?family=${name.split(' ').join('+')}:wght@${wghts}&display=swap`; const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; document.head.appendChild(link); };function applyFontForElement(element, name, wght = 500) { try { element.style.fontFamily = name; element.style.fontWeight = wght; } catch { throw new TypeError('element is invalid.') } };
/**
 * toGFontURL(font-name, font-weight): You can get a link of GoogleAPIs Font, there you need type a font name, and font weight.
 * importGFontURL(font-name, font-weight): Auto give you a tag <link rel="stylesheet" href="..."> to document head, but you need a font name, and also with a font weight.
 * applyFontForElement(HTMLElement, font-name, font-weight?): Auto apply the font-name and font-weight to an element, HTMLElement must be a VALID HTML ELEMENT, you can skip the font weight because it can auto apply the default weight for font 500.

TO GET THIS TOOL AS SCRIPT TO YOUR HTML, ADD THIS LINE TO ANYWHERE IN THE DOCUMENT BODY:
<script src="https://raw.githubusercontent.com/gfonturl/gfonturl.github.io/refs/heads/main/tool/converter.js"></script>
 */
