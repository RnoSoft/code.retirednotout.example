

import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const site = 'example.retirednotout.uk';
const dirD = 'd:\\OneDrive\\Websites\\WebsiteDatabase';
const dirL = 'd:\\OneDrive\\Temp\\Astro.Logs\\example.retirednotout.uk';
const astroDLL = require('d:/OneDrive/Websites/AstroDotNet/AstroDll/bin/release/net11.0/win-x64/publish/RnoSoftAstroDLL.node') 
export function BuildInfoWrite(value) {
    astroDLL.buildInfoWrite(value);
}
export function GetExternalLink(name, slug) {
    return astroDLL.getExternalLink(name, slug);
}
export function GetInternalLink(name, slug) {
    return astroDLL.getInternalLink(name, slug);
}

export default defineConfig({
    integrations: [
		  mdx(),

      {
        name: "buildinfo",
        hooks: { "astro:build:start": () => { astroDLL.start("build", dirD, dirL, site); }}
      },
      {
        name: "buildinfo",
        hooks: { "astro:server:start": () => { astroDLL.start("server", dirD, dirL, site); }}
      },
      {
        name: "buildinfo",
        hooks: {"astro:build:done": () => {astroDLL.end(); }}
      }
	  ],

    markdown: { 
      processor: satteri({features: {smartPunctuation: true }}) 
    },

    site: 'https://example.retirednotout.uk',
    output: 'static',
    outDir: 'd:/websites.build/retirednotout.example',
    devToolbar: {enabled: false},
    compressHTML: false,
});



