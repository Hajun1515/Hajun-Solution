const KEY='jadwal2027';
const iso=d=>d.toLocaleDateString('sv'), add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const monday=d=>add(d,-(d.getDay()+6)%7), dow=d=>(d.getDay()+6)%7, fmt=n=>+n.toFixed(2);
const SUBS={UTBK:['Penalaran Umum','Pengetahuan & Pemahaman Umum','Bacaan & Menulis','Pengetahuan Kuantitatif','Literasi Bahasa Inggris','Literasi Ilmu Pengetahuan','Penalaran Matematika'],SKD:['TWK','TIU','TKP'],STIS:['Matematika']};
const SHORT={UTBK:['PU','PPU','PBM','PK','LBING','LIP','PM'],SKD:['TWK','TIU','TKP'],STIS:['MTK']};
const COLORS=['#bcd6ff','#ffd9a8','#cfc5ff','#a8ecff','#ffc2cf','#c9efc0','#ffe68a'];
const ICONS={
  PU:'M6 4v10a4 4 0 0 0 4 4h5M6 10h9M15 7.5h5v5h-5zM15 15.5h5v5h-5z',
  PPU:'M12 6.5C10 5 7 4.5 3.5 5v13c3.500-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13',
  PBM:'M4 6h11M4 11h6M4 16h4M12 19l1-4 6.500-6.500 3 3L16 18z',
  PK:'M4 7h6M7 4v6M14 7h6M4.5 14.5l5 5M9.500 14.500l-5 5M14 15h6M14 19h6',
  LBING:'M4 5h16v11H11l-5 4v-4H4zM9 13.500l3-6 3 6M10 11.500h4',
  LIP:'M9 3.500h6M10 3.500V9l-5.500 9.500a1.300 1.300 0 0 0 1.100 2h12.800a1.300 1.300 0 0 0 1.100-2L14 9V3.500M7.500 15h9',
  PM:'M4 3.500V20h16.500M7 16c3 0 3.500-9 6.500-9s3 6 6 6',
  TWK:'M5 21V4M5 5c5-2.500 8 2.500 14 0v9c-6 2.500-9-2.500-14 0',
  TIU:'M9 17c0-2.500-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5-3 7.500zM9.500 20.500h5',
  TKP:'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-8 12-8 12 0M16 5a3 3 0 0 1 0 6M17.500 14.500c2.500.5 3.500 2.500 3.500 5.500',
  MTK:'M4 20V4l16 16zM8 16v-3l3 3zM4 8h2M4 12h2'
};
const PASS={TWK:65,TIU:80,TKP:156};
const MENU={home:'Beranda',jadwal:'Jadwal',skor:'Skor',peta:'Peta',akun:'Akun'};
const kindOf=s=>s[3]||(/skd/i.test(s[1])?'SKD':/stis|mtk/i.test(s[1])?'STIS':'UTBK');
function tasksFor(d){const p=d>new Date(2027,3,30)?'sekdin':'utbk';
  return (p=='utbk'?utbk:sekdin)[dow(d)].map((x,n)=>{const m=x[0].match(/^(\d\d\.\d\d) (.*)/),title=m?m[2]:x[0];
    return {id:[iso(monday(d)),p,dow(d),n].join('-'),date:iso(d),time:m?m[1]:'Fleksibel',title,sub:leveled(title,x[1],d)}})}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.check&&Array.isArray(d.scores))return{notes:{},...d}}catch(e){}return{check:{},notes:{},scores:[]}}
const emptyForm=()=>({date:iso(new Date()),name:'',values:{}});

// Efek Konfeti Canvas Ringan
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#fe2e4b', '#ffcb30', '#ffffff', '#ff8596', '#7ce8ff'];
  const pieces = Array.from({ length: 75 }, () => ({
    x: canvas.width * (0.2 + Math.random() * 0.6),
    y: canvas.height * 0.45,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 11 - 4,
    size: Math.random() * 7 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 12
  }));

  let frame = 0;
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // gravitasi
      p.vx *= 0.98;
      p.rot += p.vRot;
      if (p.y < canvas.height + 20) alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });
    frame++;
    if (alive && frame < 140) requestAnimationFrame(render);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(render);
}

const app=Vue.createApp({
  data:()=>({
    ICONS,SUBS,MENU,peta,view:'home',kind:'UTBK',query:'',
    selected:new Date(),data:load(),form:emptyForm(),message:'',
    user:null,email:'',password:'',syncStatus:'Belum masuk',
    muted: window.SFX ? SFX.isMuted() : false,
    animDays: 0,
    animBars: [0, 0, 0],
    animDoneCounts: [0, 0, 0]
  }),
  mounted() {
    this.animateCounters();
  },
  watch:{
    data:{
      deep:true,
      handler(v){
        try{
          localStorage.setItem(KEY,JSON.stringify(v));
          this.say('Tersimpan');
          window.Sync&&Sync.changed();
          this.animateCounters();
        }catch(e){
          this.say('Tidak bisa menyimpan di browser ini');
        }
      }
    },
    view(v) {
      if (v === 'home') {
        this.animDays = 0;
        this.animBars = [0, 0, 0];
        this.$nextTick(() => this.animateCounters());
      }
    }
  },
  computed:{
    target(){return +this.data.notes.targetUTBK||600},
    targetDays(){return Math.ceil((new Date(2027,3,20)-new Date())/864e5)},
    countdownText(){
      if(this.targetDays <= 0) return 'Fokus tes kedinasan';
      return Math.round(this.animDays) + ' hari menuju UTBK';
    },
    levelName(){return LEVEL[levelOf(new Date())]},
    quote(){const n=new Date();return QUOTES[Math.floor((n-n.getTimezoneOffset()*6e4)/864e5)%QUOTES.length]},
    todayTasks(){return tasksFor(new Date())},
    todayDoneCount(){return this.todayTasks.filter(t=>this.data.check[t.id]).length},
    shown(){return this.query?this.found:this.scheduled},
    dots(){const start=monday(new Date());return days.map((n,i)=>{const d=add(start,i),done=tasksFor(d).filter(t=>this.data.check[t.id]).length;
      return{name:n.slice(0,3),on:done>0,now:iso(d)==iso(new Date()),title:done+' tugas selesai'}})},
    weekTasks(){return Array.from({length:7},(_,i)=>tasksFor(add(monday(new Date()),i))).flat()},
    found(){const q=this.query.toLowerCase();return q?this.weekTasks.filter(t=>(t.title+' '+t.sub).toLowerCase().includes(q)):tasksFor(new Date())},
    rawProgress(){
      return [['UTBK','PK|PM|PU|PPU|Literasi'],['Matematika STIS','Matematika|MTL|Geometri|Bangun'],['SKD','SKD']].map(([name,keys])=>{
        const list=this.weekTasks.filter(t=>new RegExp(keys).test(t.title)),done=list.filter(t=>this.data.check[t.id]).length;
        return{name,done,all:list.length,pct:list.length?done/list.length*100:0};
      });
    },
    progress(){
      return this.rawProgress.map((p, i) => ({
        ...p,
        animPct: this.animBars[i] || 0,
        animDone: Math.round(this.animDoneCounts[i] || 0)
      }));
    },
    monthName(){return this.selected.toLocaleDateString('id-ID',{month:'long',year:'numeric'})},
    weekDays(){return days.map((n,i)=>{const d=add(monday(this.selected),i);return{key:iso(d),date:d,name:n.slice(0,3),number:d.getDate(),active:iso(d)==iso(this.selected)}})},
    scheduled(){return tasksFor(this.selected)},
    rows(){return this.data.scores.filter(s=>kindOf(s)==this.kind&&isFinite(s[2])).sort((a,b)=>a[0].localeCompare(b[0]))},
    latest(){return this.rows.filter(r=>r[4]).at(-1)},
    subtests(){return SUBS[this.kind].map((name,i)=>{const rows=this.rows.filter(r=>r[4]&&r[4][name]!=null).map(r=>[r[0],r[1],r[4][name]]);
      const value=this.latest?this.latest[4][name]:null,max=this.kind=='SKD'?[150,175,225][i]:Math.max(1000,value),ratio=value==null?0:Math.min(1,value/max);
      return{name,rows,value,ratio,short:SHORT[this.kind][i],color:COLORS[i],pill:this.color(name,value)}})},
    result(){const v=SUBS[this.kind].map(n=>this.form.values[n]);if(v.some(x=>x===undefined||x===''))return null;const sum=v.reduce((a,b)=>a+ +b,0);return{sum,avg:sum/v.length}},
    summary(){const r=this.result;return r?(this.kind=='SKD'?'Total '+fmt(r.sum)+', ':'')+'Rata-rata '+fmt(r.avg):'Isi semua subtes'}
  },
  methods:{
    animateCounters() {
      const targetD = Math.max(0, this.targetDays);
      const startD = this.animDays;
      const targetBars = this.rawProgress.map(p => p.pct);
      const startBars = [...this.animBars];
      const targetDones = this.rawProgress.map(p => p.done);
      const startDones = [...this.animDoneCounts];
      const duration = 550;
      const startTime = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        this.animDays = startD + (targetD - startD) * ease;
        this.animBars = targetBars.map((tb, i) => startBars[i] + (tb - startBars[i]) * ease);
        this.animDoneCounts = targetDones.map((td, i) => startDones[i] + (td - startDones[i]) * ease);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    toggleMute(){
      if(window.SFX) this.muted = SFX.toggleMute();
      this.say(this.muted ? 'Suara dimatikan' : 'Suara diaktifkan');
    },
    switchView(v){
      if(this.view !== v && window.SFX) SFX.tab();
      this.view = v;
    },
    onTaskToggle(checked){
      if(checked){
        const allDone = this.todayTasks.length > 0 && this.todayTasks.every(t => this.data.check[t.id]);
        if(allDone){
          window.SFX && SFX.completeAll();
          launchConfetti();
          this.say('Mantap! Semua tugas hari ini selesai!');
        } else {
          window.SFX && SFX.check();
        }
      } else {
        window.SFX && SFX.uncheck();
      }
    },
    onPetaCheck(e){
      if(e.target.checked) window.SFX && SFX.check();
      else window.SFX && SFX.uncheck();
    },
    onDetailToggle(){
      window.SFX && SFX.click();
    },
    selectDay(d){
      window.SFX && SFX.click();
      this.selected = d;
    },
    login(){window.SFX && SFX.click();window.Sync&&Sync.login(this.email,this.password);this.password=''},
    logout(){window.SFX && SFX.click();Sync.logout()},
    color(name,v){if(v==null||v==='')return'#ddd';const green='#bdeaa5',yellow='#ffe98a',red='#ffb4ab';
      if(this.kind=='SKD')return +v>=PASS[name]?green:red;
      if(this.kind=='UTBK')return +v>=this.target?green:+v>=this.target-100?yellow:red;
      return'#ddd'},
    rowColor(r){if(this.kind=='SKD'){if(!r[4])return'#ddd';return Object.keys(PASS).every(n=>+r[4][n]>=PASS[n])?'#bdeaa5':'#ffb4ab'}return this.color('',r[2])},
    setTarget(v){if(+v>0){this.data.notes.targetUTBK=+v;window.SFX && SFX.save()}},
    say(t){this.message=t;clearTimeout(this.timer);this.timer=setTimeout(()=>this.message='',1700)},
    openSchedule(){window.SFX && SFX.tab();this.selected=new Date();this.view='jadwal'},
    shift(n){window.SFX && SFX.click();this.selected=add(this.selected,n)},
    setKind(k){window.SFX && SFX.click();this.kind=k;this.form=emptyForm()},
    addScore(){const r=this.result;if(!r||!this.form.date)return this.say('Lengkapi tanggal dan semua subtes');
      const detail=Object.fromEntries(SUBS[this.kind].map(n=>[n,+this.form.values[n]]));
      this.data.scores.push([this.form.date,this.form.name||'Tryout',fmt(this.kind=='SKD'?r.sum:r.avg),this.kind,detail]);
      window.SFX && SFX.save();
      this.form=emptyForm()},
    removeScore(r){if(confirm('Hapus skor ini?')){window.SFX && SFX.uncheck();this.data.scores.splice(this.data.scores.indexOf(r),1)}},
    backup(){window.SFX && SFX.click();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(this.data)],{type:'application/json'}));a.download='cadangan-jadwal.json';a.click()},
    async restore(e){try{const d=JSON.parse(await e.target.files[0].text());if(!d.check||!Array.isArray(d.scores))throw 0;this.data={notes:{},...d};window.SFX && SFX.save()}catch(err){alert('File ini bukan cadangan jadwal.')}}
  }
});

// Direktif Tilt 3D Interaktif untuk Kartu Glassmorphism
app.directive('tilt', {
  mounted(el) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      const rotX = (0.5 - py) * 7;
      const rotY = (px - 0.5) * 7;
      el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      el.style.transform = `perspective(700px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  }
});

// Komponen Task Card dengan Pomodoro Timer & Stagger Animation
app.component('task-card',{
  props:['task','data','notes','index'],
  emits:['toggled'],
  data:()=>({
    open:false,
    pomoSeconds: 25 * 60,
    pomoRunning: false,
    pomoMode: 'fokus', // 'fokus' | 'istirahat'
    pomoInterval: null
  }),
  beforeUnmount(){
    clearInterval(this.pomoInterval);
  },
  computed:{
    isActiveNow(){
      if(this.data.check[this.task.id]) return false;
      const t = iso(new Date());
      if(this.task.date !== t || this.task.time === 'Fleksibel') return false;
      const nowStr = new Date().toTimeString().slice(0,5).replace(':','.');
      return this.task.time <= nowStr;
    },
    status(){
      if(this.data.check[this.task.id])return'Selesai';
      const t=iso(new Date());
      if(this.task.date!=t)return this.task.date>t?'Akan datang':'Terlewat';
      return this.task.time<=new Date().toTimeString().slice(0,5).replace(':','.')?'Sedang berjalan':'Akan datang';
    },
    formattedPomo(){
      const m = Math.floor(this.pomoSeconds / 60).toString().padStart(2, '0');
      const s = (this.pomoSeconds % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    }
  },
  methods:{
    onCheck(e){
      this.$emit('toggled', e.target.checked);
    },
    togglePomo(){
      if(this.pomoRunning){
        clearInterval(this.pomoInterval);
        this.pomoRunning = false;
        window.SFX && SFX.click();
      } else {
        window.SFX && SFX.pomodoroStart();
        this.pomoRunning = true;
        this.pomoInterval = setInterval(() => {
          if(this.pomoSeconds > 0){
            this.pomoSeconds--;
          } else {
            clearInterval(this.pomoInterval);
            this.pomoRunning = false;
            window.SFX && SFX.pomodoroDone();
            if(this.pomoMode === 'fokus'){
              this.pomoMode = 'istirahat';
              this.pomoSeconds = 5 * 60;
              this.$root.say('Sesi fokus selesai! Waktunya istirahat 5 menit.');
            } else {
              this.pomoMode = 'fokus';
              this.pomoSeconds = 25 * 60;
              this.$root.say('Istirahat selesai! Siap lanjut fokus?');
            }
          }
        }, 1000);
      }
    },
    resetPomo(){
      clearInterval(this.pomoInterval);
      this.pomoRunning = false;
      this.pomoMode = 'fokus';
      this.pomoSeconds = 25 * 60;
      window.SFX && SFX.click();
    }
  },
  template:`<div class="card task tilt-card stagger-item" v-tilt :class="{done:data.check[task.id], 'active-now': isActiveNow}" :style="{'--stagger': index || 0}">
    <div>
      <b>{{task.title}}</b>
      <div class="mute"><span v-if="isActiveNow" class="status-dot"></span>{{status}} · {{task.time}}</div>
      <div>{{task.sub}}</div>

      <!-- Timer Fokus Pomodoro untuk tugas yang sedang berjalan -->
      <div class="pomo-box" v-if="isActiveNow || pomoRunning || pomoSeconds !== 1500">
        <div>
          <span class="pomo-tag">{{pomoMode === 'fokus' ? 'Timer Fokus (25m)' : 'Istirahat (5m)'}}</span>
          <span class="pomo-time">{{formattedPomo}}</span>
        </div>
        <div class="pomo-btns">
          <button class="start-pomo" @click="togglePomo">{{pomoRunning ? 'Jeda' : 'Mulai'}}</button>
          <button @click="resetPomo" aria-label="Reset timer">↺</button>
        </div>
      </div>

      <template v-if="notes">
        <textarea v-if="open||data.notes[task.id]" v-model="data.notes[task.id]" placeholder="Catatan"></textarea>
        <button v-else style="margin-top:8px" @click="open=true">Tambah catatan</button>
      </template>
    </div>
    <input type="checkbox" v-model="data.check[task.id]" @change="onCheck" :aria-label="'Selesai: '+task.title">
  </div>`
});

app.component('trend-chart',{props:['rows','paint'],
  computed:{points(){const list=this.rows.slice(-8),max=Math.max(...list.map(r=>+r[2]),1);return list.map((r,i)=>{const x=list.length<2?170:30+i*280/(list.length-1),y=145-r[2]/max*120;const strong={'#bdeaa5':'#3fae3f','#ffe98a':'#d99a00','#ffb4ab':'#e8303f'};
return{x,y,value:r[2],label:r[0].slice(5),color:strong[this.paint(r)]||'#999'}})},
    change(){const r=this.rows;if(r.length<2)return'';const d=fmt(r.at(-1)[2]-r.at(-2)[2]);return'Perubahan terakhir: '+(d>0?'+':'')+d}},
  template:`<p v-if="!rows.length">Belum ada nilai.</p><div v-else><svg viewBox="0 0 340 180">
  <rect v-for="p in points" :x="p.x-9" :y="p.y" width="18" :height="145-p.y" rx="4" style="fill:var(--line)"/>
  <polyline pathLength="1" :points="points.map(p=>p.x+','+p.y).join(' ')" style="fill:none;stroke:var(--mute);stroke-width:2"/>
  <g v-for="p in points"><circle :cx="p.x" :cy="p.y" r="5" :style="{fill:p.color}"/><text :x="p.x" :y="p.y-9" text-anchor="middle" :style="{fill:p.color,fontWeight:600}">{{p.value}}</text><text :x="p.x" y="162" text-anchor="middle">{{p.label}}</text></g>
  </svg><div>{{change}}</div></div>`});

app.component('radar-chart',{props:['items'],
  methods:{point(i,r){const a=i/this.items.length*2*Math.PI-Math.PI/2;return[150+Math.cos(a)*r,138+Math.sin(a)*r]},
    ring(radius){return this.items.map((s,i)=>this.point(i,typeof radius=='number'?radius:s.ratio*100)).join(' ')}},
  template:`<svg viewBox="0 0 300 270"><polygon v-for="r in [20,40,60,80,100]" :points="ring(r)" style="fill:none;stroke:#3b9cf0"/>
  <g v-for="(s,i) in items"><line x1="150" y1="138" :x2="point(i,100)[0]" :y2="point(i,100)[1]" style="stroke:#3b9cf0"/><text :x="point(i,118)[0]" :y="point(i,118)[1]+4" text-anchor="middle">{{s.short}}</text></g>
  <polygon :points="ring()" style="fill:#e8303f44;stroke:#e8303f;stroke-width:2"/></svg>`});

const vm=app.mount('#app');
const openedOn=iso(new Date());
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden && iso(new Date())!==openedOn) location.reload();
});
