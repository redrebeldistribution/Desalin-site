// Validate learn data files: node tools/check.js
var fs=require('fs'),vm=require('vm'),path=require('path');
var root=path.join(__dirname,'..','learn','data'),langs=['fr','ht','en'],subs=['math','lang','sci','world','ai','biz','proj'],bad=0,ids={};
function err(m){console.log('ERROR',m);bad++}
langs.forEach(function(l){subs.forEach(function(s){
  var f=path.join(root,l,s+'.js'); if(!fs.existsSync(f)){console.log('missing',l+'/'+s);return}
  var ctx={DATA:{}}; try{vm.runInNewContext(fs.readFileSync(f,'utf8'),ctx)}catch(e){return err(f+': '+e.message)}
  var d=ctx.DATA[s]; if(!d||!d.units)return err(f+': DATA.'+s+'.units missing');
  var seen={}; ids[l+s]=d.units.map(function(u){return u.id});
  d.units.forEach(function(u,i){var w=l+'/'+s+'#'+i+' '+u.id;
    ['id','t','s','body','explain'].forEach(function(k){if(typeof u[k]!=='string'||!u[k].trim())err(w+': '+k)});
    if(!Array.isArray(u.goals)||!u.goals.length)err(w+': goals');
    if(seen[u.id])err(w+': duplicate id');seen[u.id]=1;
    if(!Array.isArray(u.quiz)||u.quiz.length<4)err(w+': quiz needs >=4');
    (u.quiz||[]).forEach(function(q,j){if(q.length!==4||!Array.isArray(q[1])||typeof q[2]!=='number'||q[2]<0||q[2]>=q[1].length||!q[3])err(w+' q'+j);
      if(new Set(q[1]).size!==q[1].length)err(w+' q'+j+' duplicate options')});
    if(/<script|onerror|onclick/i.test(u.body))err(w+': script in body');
  });
  console.log('ok',l+'/'+s,d.units.length,'units');
})});
['math','sci','world','ai','biz','proj'].forEach(function(s){var a=ids['en'+s];if(!a)return;langs.forEach(function(l){if(ids[l+s]&&ids[l+s].join()!==a.join())err(s+': ids differ in '+l)})});
console.log(bad?bad+' error(s)':'all good');process.exit(bad?1:0);
