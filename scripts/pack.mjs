import {readFile,writeFile} from 'node:fs/promises';
import {basename,join} from 'node:path';
const folder='dist';
let html=await readFile(join(folder,'index.html'),'utf8');
// Vite normally emits hashed files. Embed the compiled entry and CSS to
// eliminate stale HTML/asset mismatches on project-site CDNs.
const entry=html.match(/<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"[^>]*><\/script>/i);
const style=html.match(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/i);
if(!entry||!style)throw new Error('Expected compiled JS and CSS assets; refusing to deploy source HTML');
const resolveAsset=url=>join(folder,'assets',basename(new URL(url,'https://example.invalid/hellbreach/').pathname));
const js=await readFile(resolveAsset(entry[1]),'utf8');
const css=await readFile(resolveAsset(style[1]),'utf8');
if(js.length<100000||css.length<1000)throw Error('Unexpectedly small compiled assets');
html=html.replace(entry[0],()=>'<script type="module" data-build="hellbreach-0.3.1">'+js.replace(/<\/script/gi,'<\\/script')+'</script>');
html=html.replace(style[0],()=>'<style data-build="hellbreach-0.3.1">'+css.replace(/<\/style/gi,'<\\/style')+'</style>');
if(/<script\b[^>]*\bsrc="\/src\//i.test(html))throw Error('Uncompiled source entry found');
await writeFile(join(folder,'index.html'),html);
await writeFile(join(folder,'.nojekyll'),'');
console.log('Packed HELLBREACH 0.3.1:',Buffer.byteLength(html),'bytes; JS and CSS embedded.');
