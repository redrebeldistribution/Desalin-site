var fs=require('fs'),vm=require('vm'),path=require('path');var root=path.join(__dirname,'..','sujets','data'),bad=0,sig={};
['fr','ht','en','es','pt'].forEach(function(l){['culture','cuisine','monde'].forEach(function(k){var f=path.join(root,l,k+'.js');if(!fs.existsSync(f)){console.log('missing',l,k);return}
var c={DATA:{}};try{vm.runInNewContext(fs.readFileSync(f,'utf8'),c)}catch(e){bad++;return console.log('ERROR',f,e.message)}var d=c.DATA['topic_'+k];
if(!d||!d.sections||!d.items||!d.title){bad++;return console.log('ERROR shape',f)}var S={};d.sections.forEach(function(s){S[s.id]=1});
d.items.forEach(function(x){if(!x.id||!x.title||!x.body||!S[x.section]){bad++;console.log('ERROR item',l,k,x.id)}(x.links||[]).forEach(function(u){if(!/^https:\/\//.test(u.url)){bad++;console.log('ERROR url',l,k,x.id)}})});
sig[l+k]=d.items.map(function(x){return x.id+(x.links||[]).map(function(u){return u.url}).join()}).join('|');console.log('ok',l,k,d.items.length,'items')})});
['culture','cuisine','monde'].forEach(function(k){['fr','ht','es','pt'].forEach(function(l){if(sig['en'+k]&&sig[l+k]&&sig[l+k]!==sig['en'+k]){bad++;console.log('ERROR ids/urls differ',l,k)}})});
console.log(bad?bad+' error(s)':'all good');process.exit(bad?1:0);
