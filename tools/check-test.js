var fs=require('fs'),vm=require('vm'),path=require('path');var root=path.join(__dirname,'..','learn','data'),bad=0,sig={};
['fr','ht','en'].forEach(function(l){['math','lang','sci','world'].forEach(function(s){var f=path.join(root,l,'test-'+s+'.js');if(!fs.existsSync(f)){console.log('missing',l,s);return}
var c={DATA:{}};try{vm.runInNewContext(fs.readFileSync(f,'utf8'),c)}catch(e){bad++;return console.log('ERROR',f,e.message)}
var d=c.DATA['test_'+s];if(!d||!d.items||!d.skills){bad++;return console.log('ERROR',f,'shape')}
var ids={};d.items.forEach(function(it,i){var w=l+'/'+s+' '+it.id;if(ids[it.id]){bad++;console.log('ERROR dup',w)}ids[it.id]=1;
if(!d.skills[it.skill]){bad++;console.log('ERROR skill',w)}if(!Array.isArray(it.o)||it.o.length!==4||typeof it.a!=='number'||it.a<0||it.a>3||!it.q){bad++;console.log('ERROR item',w)}
if(new Set(it.o).size!==4){bad++;console.log('ERROR dup options',w)}if(it.p&&!(d.passages||{})[it.p]){bad++;console.log('ERROR passage',w)}});
if(s==='lang'&&!d.writing){bad++;console.log('ERROR writing',l)}
if(s!=='lang')sig[l+s]=d.items.map(function(x){return x.id+x.skill+x.a}).join();
var per={};d.items.forEach(function(x){per[x.skill]=(per[x.skill]||0)+1});console.log('ok',l,s,d.items.length,'items',JSON.stringify(per))})});
['math','sci','world'].forEach(function(s){if(sig['en'+s]){['fr','ht'].forEach(function(l){if(sig[l+s]&&sig[l+s]!==sig['en'+s]){bad++;console.log('ERROR',s,l,'ids/skills/answers differ from en')}})}});
console.log(bad?bad+' error(s)':'all good');process.exit(bad?1:0);
