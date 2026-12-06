var fs=require('fs'),vm=require('vm'),path=require('path');var root=path.join(__dirname,'..','histoire','data'),bad=0,ids={},links=[],sig={};
['fr','ht','en','es','pt'].forEach(function(l){['A','B','C','D','E','F','G','H','I'].forEach(function(p){var f=path.join(root,l,p+'.js');if(!fs.existsSync(f)){console.log('missing',l,p);return}
var c={DATA:{}};try{vm.runInNewContext(fs.readFileSync(f,'utf8'),c)}catch(e){bad++;return console.log('ERROR',f,e.message)}var d=c.DATA['hist_'+p];
if(!d||!d.eras||!d.people||!d.events){bad++;return console.log('ERROR shape',f)}
d.people.forEach(function(x){if(!x.id||!x.name||!x.bio||!x.role||!x.era){bad++;console.log('ERROR person',l,p,x.id)}(x.src||[]).forEach(function(s){if(!s.label||(s.url&&!/^https:\/\//.test(s.url))){bad++;console.log('ERROR src',l,p,x.id)}});ids[l+x.id]=1;(x.links||[]).forEach(function(k){links.push([l,x.id,k[0]])})});
sig[l+p]=d.people.map(function(x){return x.id}).join();console.log('ok',l,p,d.eras.length,'eras',d.people.length,'people',d.events.length,'events')})});
links.forEach(function(k){if(!ids[k[0]+k[2]])console.log('warn unresolved link',k.join(' → '))});
['A','B','C','D','E','F','G','H','I'].forEach(function(p){['fr','ht','es','pt'].forEach(function(l){if(sig['en'+p]&&sig[l+p]&&sig[l+p]!==sig['en'+p]){bad++;console.log('ERROR ids differ',l,p)}})});
console.log(bad?bad+' error(s)':'all good');process.exit(bad?1:0);
