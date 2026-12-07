var fs=require('fs'),vm=require('vm'),path=require('path');var root=path.join(__dirname,'..','discours','data'),bad=0,sig={},who={};
'ABCDEFGHI'.split('').forEach(function(p){var c={DATA:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','histoire','data','en',p+'.js'),'utf8'),c);c.DATA['hist_'+p].people.forEach(function(x){who[x.id]=1})});
var all={};
['en','fr','ht','es','pt'].forEach(function(l){['S1','S2','S3','S4'].forEach(function(p){var f=path.join(root,l,p+'.js');if(!fs.existsSync(f)){console.log('missing',l,p);return}
var c={DATA:{}};try{vm.runInNewContext(fs.readFileSync(f,'utf8'),c)}catch(e){bad++;return console.log('ERROR',f,e.message)}var d=c.DATA['speech_'+p];if(!d||!d.speeches){bad++;return console.log('ERROR shape',f)}
d.speeches.forEach(function(s){var w=l+'/'+p+' '+s.id;['id','date','title','context','summary','why','rights','kind'].forEach(function(k){if(!s[k]){bad++;console.log('ERROR',w,k)}});
if(typeof s.year!=='number'){bad++;console.log('ERROR year',w)}if(s.speaker&&!who[s.speaker]){bad++;console.log('ERROR speaker not in who\'s who',w,s.speaker)}if(!s.speaker&&!s.speakerName){bad++;console.log('ERROR no speaker',w)}
if(s.year<1929&&s.rights!=='public domain')console.log('warn rights',w);(s.links||[]).forEach(function(k){if(!/^https:\/\//.test(k.url)){bad++;console.log('ERROR url',w)}});
if(s.quote&&s.rights==='protected'&&s.quote.text.split(/\s+/).length>15){bad++;console.log('ERROR quote too long (protected)',w)}if(s.quote&&s.quote.text.split(/\s+/).length>30){bad++;console.log('ERROR quote too long',w)}
if(l==='en'){if(all[s.id]){bad++;console.log('ERROR dup id',s.id)}all[s.id]=1}});
sig[l+p]=d.speeches.map(function(s){return s.id+s.year+s.speaker+(s.links||[]).map(function(k){return k.url}).join()+(s.quote?s.quote.text:'')}).join('|');
console.log('ok',l,p,d.speeches.length,'speeches')})});
['S1','S2','S3','S4'].forEach(function(p){['fr','ht','es','pt'].forEach(function(l){if(sig['en'+p]&&sig[l+p]&&sig[l+p]!==sig['en'+p]){bad++;console.log('ERROR differs from en (ids/years/speakers/urls/quote text)',l,p)}})});
console.log(bad?bad+' error(s)':'all good');process.exit(bad?1:0);
