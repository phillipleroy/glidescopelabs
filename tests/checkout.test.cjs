const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {getCheckoutUrl} = require('../dist/checkout.js');
const valid='https://glidescopelabs.gumroad.com/l/example-product';
const cases=[
 [undefined,null], [{},null], [{saleReady:false,gumroadUrl:valid},null],
 [{saleReady:'true',gumroadUrl:valid},null], [{saleReady:1,gumroadUrl:valid},null],
 [{saleReady:true,gumroadUrl:''},null], [{saleReady:true,gumroadUrl:valid},valid],
 [{saleReady:true,gumroadUrl:'https://gumroad.com/l/example'},'https://gumroad.com/l/example'],
 ...['http://gumroad.com/l/example','javascript:alert(1)','https://gumroad.com.evil.example/l/example','https://evilgumroad.com/l/example','https://a.b.gumroad.com/l/example','https://gumroad.com/','https://gumroad.com/login','https://user:pass@gumroad.com/l/example','https://gumroad.com:444/l/example','https://gumroad.com/l/example?next=https://evil.example','https://gumroad.com/l/example#buy','https://gumroad.com/l/a/b'].map(gumroadUrl=>[{saleReady:true,gumroadUrl},null])
];
cases.forEach(([input,expected])=>assert.equal(getCheckoutUrl(input),expected,JSON.stringify(input)));
const configWindow={};vm.runInNewContext(fs.readFileSync('dist/product-config.js','utf8'),{window:configWindow});
assert.equal(configWindow.GLIDESCOPE_PRODUCT.saleReady,true);
assert.equal(configWindow.GLIDESCOPE_PRODUCT.gumroadUrl,'https://glidescopelabs.gumroad.com/l/kaxdzk');
assert.equal(getCheckoutUrl(configWindow.GLIDESCOPE_PRODUCT),configWindow.GLIDESCOPE_PRODUCT.gumroadUrl);
let mutations=0;const disabledDoc={querySelector(){mutations++;throw Error('Disabled checkout must not touch the DOM');}};
vm.runInNewContext(fs.readFileSync('dist/app.js','utf8'),{window:{GLIDESCOPE_PRODUCT:{saleReady:false,gumroadUrl:valid},GlideScopeCheckout:{getCheckoutUrl}},document:disabledDoc});
vm.runInNewContext(fs.readFileSync('dist/app.js','utf8'),{window:{},document:disabledDoc});
assert.equal(mutations,0);
let children;const badge={textContent:'Coming soon'};const panel={replaceChildren(...nodes){children=nodes;}};
const enabledDoc={querySelector(s){return s==='#product-purchase'?panel:badge;},createElement(tag){return {tag,setAttribute(name,value){this[name]=value;}};}};
vm.runInNewContext(fs.readFileSync('dist/app.js','utf8'),{window:{GLIDESCOPE_PRODUCT:{saleReady:true,gumroadUrl:valid},GlideScopeCheckout:{getCheckoutUrl}},document:enabledDoc});
assert.equal(badge.textContent,'Available');assert.equal(children.length,3);assert.equal(children[1].href,valid);assert.equal(children[1].tag,'a');assert.equal(children[1].textContent,'Get the assessment');
console.log(`Passed ${cases.length} checkout URL/activation cases, published product config, no-mutation fallback, and enabled DOM link rendering.`);
