var fs=require('fs'),vm=require('vm'),path=require('path');var root=path.join(__dirname,'..','vodou','data'),bad=0,sig={},who={},ids={};
['en'].forEach(function(l){'ABCDE'.split('').forEach(function(p){var f=path.join(__dirname,'..','histoire','data',l,p+'.js');var c={DATA:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),c);c.DATA['hist_'+p].people.forEach(function(x){who[x.id]=1})})});
['en','fr','ht','es','pt'].forEach(function(l){['H','S','P'].forEach(function(p){var f=path.join(root,l,p+'.js');if(!fs.existsSync(f)){console.log('missing',l,p);return}
var c={DATA:{}};try{vm.runInNewContext(fs.readFileSync(f,'utf8'),c)}catch(e){bad++;return console.log('ERROR',f,e.message)}var d=c.DATA['vodou_'+p];if(!d||!d.blocks||!d.sources){bad++;return console.log('ERROR shape',f)}
var S={};d.sources.forEach(function(s){if(S[s.id]){bad++;console.log('ERROR dup source',l,p,s.id)}S[s.id]=1;if(s.url&&!/^https:\/\//.test(s.url)){bad++;console.log('ERROR url',l,s.id)}});var n=0;
d.blocks.forEach(function(b){if(l==='en')ids[b.id]=1;if(!b.id||!b.name||!b.summary){bad++;console.log('ERROR block',l,p,b.id)}(b.links||[]).forEach(function(k){n++;if(!k.what||!k.detail||!(k.src||[]).length){bad++;console.log('ERROR link without source',l,p,b.id,k.what)}(k.src||[]).forEach(function(s){if(!S[s]){bad++;console.log('ERROR unknown source',l,p,b.id,s)}})});(b.people||[]).forEach(function(x){if(!who[x])console.log('warn person',b.id,x)})});
sig[l+p]=d.blocks.map(function(b){return b.id+(b.links||[]).length}).join()+'|'+d.sources.map(function(s){return s.id+(s.url||'')}).join();
console.log('ok',l,p,d.blocks.length,'blocks',n,'links',d.sources.length,'sources')})});
['H','S','P'].forEach(function(p){['fr','ht','es','pt'].forEach(function(l){if(sig['en'+p]&&sig[l+p]&&sig[l+p]!==sig['en'+p]){bad++;console.log('ERROR differs from en',l,p)}})});
console.log(bad?bad+' error(s)':'all good');process.exit(bad?1:0);
