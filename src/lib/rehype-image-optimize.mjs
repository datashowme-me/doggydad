/**
 * Rehype plugin: apply image optimizations to Markdown-rendered <img> elements.
 *
 * For raster images listed in image-manifest.json:
 *   - adds width/height (kills CLS)
 *   - adds loading="lazy" + decoding="async" (first image stays eager)
 *   - wraps in <picture> with a WebP <source> + responsive srcset
 * For SVG images: adds loading="lazy" + decoding="async" + dimensions when known.
 *
 * Degrades gracefully: if the manifest is missing, images are left untouched.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

let manifest = {};
try {
  const manifestPath = fileURLToPath(new URL('./image-manifest.json', import.meta.url));
  manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
} catch {
  manifest = {};
}

const RASTER_RE = /\.(jpe?g|png)(?:[?#].*)?$/i;

function webpSrc(src) {
  return src.replace(/\.(jpe?g|png)([?#].*)?$/i, '.webp$2');
}
function smallWebpSrc(src) {
  return src.replace(/\.(jpe?g|png)([?#].*)?$/i, '.720w.webp$2');
}

export default function rehypeImageOptimize() {
  return (tree) => {
    let first = true;

    const visit = (node, parent, index) => {
      if (!node || typeof node !== 'object') return;

      if (node.type === 'element' && node.tagName === 'img') {
        const props = node.properties || (node.properties = {});
        const rawSrc = typeof props.src === 'string' ? props.src : '';
        const src = rawSrc.split(/[?#]/)[0];
        const entry = manifest[src];

        if (entry) {
          if (entry.width) props.width = entry.width;
          if (entry.height) props.height = entry.height;
        }

        if (first) {
          props.fetchpriority = 'high';
          first = false;
        } else {
          props.loading = 'lazy';
          props.decoding = 'async';
        }

        // Build responsive <picture> for raster images with a generated WebP.
        if (entry?.webp && RASTER_RE.test(rawSrc)) {
          const srcset = entry.smallWebp
            ? `${smallWebpSrc(rawSrc)} 720w, ${webpSrc(rawSrc)} ${entry.width}w`
            : `${webpSrc(rawSrc)} ${entry.width}w`;
          const picture = {
            type: 'element',
            tagName: 'picture',
            properties: {},
            children: [
              {
                type: 'element',
                tagName: 'source',
                properties: {
                  type: 'image/webp',
                  srcset,
                  sizes: '(max-width: 900px) 100vw, 760px'
                },
                children: []
              },
              node
            ]
          };
          if (parent && typeof index === 'number') parent.children[index] = picture;
          return; // do not recurse into the img's (empty) children
        }
      }

      if (Array.isArray(node.children)) {
        for (let i = 0; i < node.children.length; i += 1) {
          visit(node.children[i], node, i);
        }
      }
    };

    visit(tree, null, -1);
  };
}
