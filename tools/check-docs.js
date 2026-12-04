var fs=require('fs'),vm=require('vm'),path=require('path');var root=path.join(__dirname,'..','documents','data'),bad=0,sig={},who={};
var hs=fs.readFileSync(path.join(__dirname,'..','histoire','SCHEMA.md'),'utf8');
['fr','ht','en','es','pt'].forEach(function(l){'ABCDE'.split('').forEach(function(p){var f=path.join(__dirname,'..','histoire','data',l,p+'.js');if(!fs.existsSync(f))return;var c={DATA:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),c);(c.DATA['hist_'+p].people||[]).forEach(function(x){who[x.id]=1})})});
var allIds={};
['fr','ht','en','es','pt'].forEach(function(l){['K1','K2','L','F'].forEach(function(p){var f=path.join(root,l,p+'.js');if(!fs.existsSync(f)){console.log('missing',l,p);return}
var c={DATA:{}};try{vm.runInNewContext(fs.readFileSync(f,'utf8'),c)}catch(e){bad++;return console.log('ERROR',f,e.message)}var d=c.DATA['docs_'+p];
if(!d||!d.docs||!d.groups){bad++;return console.log('ERROR shape',f)}
d.docs.forEach(function(x){var w=l+'/'+p+' '+x.id;['id','group','title','date','summary','status'].forEach(function(k){if(!x[k]){bad++;console.log('ERROR',w,k)}});
if(typeof x.year!=='number'){bad++;console.log('ERROR year',w)}(x.people||[]).forEach(function(i){if(!who[i])console.log('warn unknown person',w,i)});
(x.links||[]).forEach(function(k){if(!/^https:\/\//.test(k.url)){bad++;console.log('ERROR url',w,k.url)}});if(l==='en'){if(allIds[x.id]){bad++;console.log('ERROR duplicate id across parts',x.id)}allIds[x.id]=1}});
sig[l+p]=d.docs.map(function(x){return x.id+x.year+(x.links||[]).map(function(k){return k.url}).join()}).join('|');
console.log('ok',l,p,d.docs.length,'docs',d.docs.reduce(function(n,x){return n+(x.links||[]).length},0),'links')})});
['K1','K2','L','F'].forEach(function(p){['fr','ht','es','pt'].forEach(function(l){if(sig['en'+p]&&sig[l+p]&&sig[l+p]!==sig['en'+p]){bad++;console.log('ERROR ids/years/urls differ',l,p)}})});
console.log(bad?bad+' error(s)':'all good');process.exit(bad?1:0);
