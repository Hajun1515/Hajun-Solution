(function(){
  if(!SUPABASE_URL||!SUPABASE_KEY){vm.syncStatus='Sinkronisasi belum diatur (isi js/config.js).';return}
  const db=supabase.createClient(SUPABASE_URL,SUPABASE_KEY), BASE='jadwal2027-synced';
  let synced={},timer,chain=Promise.resolve();
  try{synced=JSON.parse(localStorage.getItem(BASE))||{}}catch(e){}

  // data aplikasi -> daftar "kunci: nilai"
  function flat(d){const o={};
    for(const k in d.check)o['c:'+k]=d.check[k];
    for(const k in d.notes)o['n:'+k]=d.notes[k];
    d.scores.forEach(s=>{s[5]=s[5]||Date.now().toString(36)+Math.random().toString(36).slice(2,8);o['s:'+s[5]]=[...s]});
    return o}
  function unflat(o){const d={check:{},notes:{},scores:[]};
    for(const key in o){const v=o[key],id=key.slice(2);if(v===null)continue;
      if(key[0]=='c')d.check[id]=v;else if(key[0]=='n')d.notes[id]=v;else d.scores.push(v)}
    return d}
    const norm=v=>Array.isArray(v)?v.map(norm):v&&typeof v=='object'
    ?Object.fromEntries(Object.keys(v).sort().map(k=>[k,norm(v[k])])):v;
  const same=(a,b)=>JSON.stringify(norm(a))===JSON.stringify(norm(b));
  const keep=()=>{try{localStorage.setItem(BASE,JSON.stringify(synced))}catch(e){}};
  // perubahan di perangkat ini yang belum terkirim (null = dihapus)
  function pending(){const now=flat(vm.data),out={};
    for(const k in now)if(!same(now[k],synced[k]))out[k]=now[k];
    for(const k in synced)if(!(k in now)&&synced[k]!==null)out[k]=null;
    return out}

  async function sync(){
    if(!vm.user)return;
    try{
      const remote={};
      for(let from=0;;from+=1000){
        const {data,error}=await db.from('items').select('key,value').order('key').range(from,from+999);
        if(error)throw error;
        data.forEach(r=>remote[r.key]=r.value);
        if(data.length<1000)break}
      const local=pending(),merged={...flat(vm.data),...remote,...local};
      Object.assign(synced,remote);
      const next=unflat(merged);
      if(!same(flat(next),flat(vm.data)))vm.data=next;
      const rows=Object.entries(pending()).map(([key,value])=>({user_id:vm.user.id,key,value,updated_at:new Date().toISOString()}));
      if(rows.length){const {error}=await db.from('items').upsert(rows,{onConflict:'user_id,key'});if(error)throw error;
        rows.forEach(r=>synced[r.key]=r.value)}
      keep();vm.syncStatus='Tersinkron';
    }catch(e){vm.syncStatus='Belum tersinkron, akan dicoba lagi. '+(e.message||'')}
  }
  const queue=()=>chain=chain.then(sync);

  window.Sync={
    changed(){clearTimeout(timer);timer=setTimeout(queue,1000)},
    async login(email,password){const {error}=await db.auth.signInWithPassword({email,password});if(error)vm.syncStatus='Gagal masuk: '+error.message},
    async logout(){await db.auth.signOut();vm.syncStatus='Sudah keluar. Data tetap ada di perangkat ini.'}
  };
  db.auth.onAuthStateChange((event,session)=>{vm.user=session?session.user:null;if(vm.user){setTimeout(queue,0);if(event=='SIGNED_IN'&&vm.view=='akun')vm.view='home'}
    else if(event=='INITIAL_SESSION'||event=='SIGNED_OUT')vm.view='akun'});
  addEventListener('online',queue);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue()});
  setInterval(()=>{if(!document.hidden)queue()},60000);
})();
