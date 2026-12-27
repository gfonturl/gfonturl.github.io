# General
A lightweight web tool for developers to quickly build fonts.googleapis.com/css2 URLs by choosing font family names and weights (wght).

# Website
In the website, at <a href="https://gfonturl.github.io">GFontURL</a>, you can use it and push what you see there to your project. But, script can't read any its value, it's for you, for who using.
There are some instructions, so you can use the GFontURL there, with no instruction here. But... if you need a REAL TOOL but script can read, scroll downnnnnn...

# FOR SCRIPT - FUNCTIONS
To get an auto script to your projects, push this line at anywhere in the Document's Body:<br>
<code><script src="https://raw.githubusercontent.com/gfonturl/gfonturl.github.io/refs/heads/main/tool/converter.js"></script></code><br>
And you can use it like:
 * toGFontURL(font-name, font-weight): You can get a link of GoogleAPIs Font, there you need type a font name, and font weight.
 * importGFontURL(font-name, font-weight): Auto give you a tag <link rel="stylesheet" href="..."> to document head, but you need a font name, and also with a font weight.
 * applyFontForElement(HTMLElement, font-name, font-weight?): Auto apply the font-name and font-weight to an element, HTMLElement must be a VALID HTML ELEMENT, you can skip the font weight because it can auto apply the default weight for font 500.
# Credits
By <a href="https://github.com/anhquanpromaz">anhquanpromaz</a>
