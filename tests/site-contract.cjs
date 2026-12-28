'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const routes=['/','/about','/videos','/vr-games','/community','/follow','/inquiries','/privacy'];
for(const route of routes){
 const file=path.join('.',route,'index.html'),html=fs.readFileSync(file,'utf8');
 assert.match(html,/<html lang="en"/);assert.match(html,/<title>[^<]+<\/title>/);
 assert.equal((html.match(/<main\b/g)||[]).length,1);
 assert.match(html,/<main id="main-content" tabindex="-1">/);
 assert.match(html,/<a class="skip-link" href="#main-content">/);
 const nav=html.match(/<nav aria-label="Main navigation">([\s\S]*?)<\/nav>/)?.[1];assert.ok(nav);
 const links=[...nav.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)].map(m=>[m[1],m[0]]);
 assert.deepEqual(links.map(x=>x[0]).sort(),routes.slice().sort());
 assert.equal(links.filter(x=>x[1].includes('aria-current="page"')).length,1);
 assert.ok(links.find(x=>x[0]===route)[1].includes('aria-current="page"'));
 for(const [,href] of html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)){
  if(href.startsWith('//'))continue;
  const local=href.replace(/^\//,'');assert.ok(fs.existsSync(local)||fs.existsSync(path.join(local,'index.html')),'Missing asset/route '+href+' on '+route);
 }
}
assert.match(fs.readFileSync('style.css','utf8'),/\.skip-link:focus\{/);
console.log('Eight pages: navigation, current route, skip links and local assets passed.');
