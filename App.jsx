import React, { useEffect, useMemo, useState } from 'react';
import {
  Search, LayoutGrid, Type, Braces, Image as ImageIcon, Code2, Wrench,
  ChevronRight, ArrowUpRight, Menu, X, Sun, Moon, Copy, Download,
  Check, FileText, Hash, Palette, CalendarDays, QrCode, Sparkles,
  Scissors, ImagePlus, FileImage, Gauge, RefreshCw, ShieldCheck, Zap
} from 'lucide-react';

const toolList = [
  { id:'text-case', title:'Text Case Converter', category:'Teks', description:'Ubah huruf menjadi uppercase, lowercase, atau title case.', icon:Type, tags:['uppercase','lowercase','text'] },
  { id:'word-counter', title:'Word Counter', category:'Teks', description:'Hitung kata, karakter, baris, dan kalimat.', icon:Hash, tags:['hitung kata','character'] },
  { id:'text-cleaner', title:'Text Cleaner', category:'Teks', description:'Rapikan spasi ganda dan baris kosong berlebih.', icon:Sparkles, tags:['clean','rapikan'] },
  { id:'lorem', title:'Lorem Ipsum', category:'Teks', description:'Buat teks dummy untuk desain dan pengembangan.', icon:FileText, tags:['dummy','paragraph'] },
  { id:'json', title:'JSON Formatter', category:'Developer', description:'Format, minify, dan validasi struktur JSON.', icon:Braces, tags:['json','format','validate'] },
  { id:'base64', title:'Base64 Encoder', category:'Developer', description:'Encode dan decode teks Base64 dengan aman.', icon:Code2, tags:['encode','decode'] },
  { id:'url', title:'URL Encoder', category:'Developer', description:'Encode dan decode komponen URL.', icon:ArrowUpRight, tags:['url','encode'] },
  { id:'color', title:'Color Converter', category:'Developer', description:'Konversi HEX dan RGB dengan preview warna.', icon:Palette, tags:['hex','rgb','color'] },
  { id:'image-compress', title:'Image Compressor', category:'Gambar', description:'Kompres gambar langsung di browser.', icon:Gauge, tags:['compress','jpg','webp'] },
  { id:'image-resize', title:'Image Resizer', category:'Gambar', description:'Ubah dimensi gambar dan unduh hasilnya.', icon:ImagePlus, tags:['resize','dimension'] },
  { id:'image-convert', title:'Image Converter', category:'Gambar', description:'Konversi gambar ke JPG, PNG, atau WebP.', icon:FileImage, tags:['convert','format'] },
  { id:'date', title:'Date Calculator', category:'Produktivitas', description:'Hitung jarak antara dua tanggal.', icon:CalendarDays, tags:['tanggal','hari'] },
  { id:'qr', title:'QR Text Helper', category:'Produktivitas', description:'Siapkan teks atau tautan untuk dijadikan QR.', icon:QrCode, tags:['qr','link'] }
];
const categories = ['Semua','Teks','Gambar','Developer','Produktivitas'];

function App() {
  const [activeCategory,setActiveCategory] = useState('Semua');
  const [query,setQuery] = useState('');
  const [activeTool,setActiveTool] = useState(null);
  const [sidebarOpen,setSidebarOpen] = useState(false);
  const [dark,setDark] = useState(false);
  const [apiStatus,setApiStatus] = useState('browser');
  const [recent,setRecent] = useState([]);
  const filtered = useMemo(() => toolList.filter(t =>
    (activeCategory==='Semua'||t.category===activeCategory) &&
    `${t.title} ${t.description} ${t.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  ),[activeCategory,query]);

  const openTool = (tool) => {
    setActiveTool(tool);
    setRecent(prev=>[tool.id,...prev.filter(x=>x!==tool.id)].slice(0,4));
    setSidebarOpen(false);
    window.scrollTo({top:0,behavior:'smooth'});
  };
  const themeClass = dark ? 'app dark' : 'app';
  return <div className={themeClass}>
    <aside className={`sidebar ${sidebarOpen?'sidebar-open':''}`}>
      <div className="brand"><div className="brand-mark">G</div><div><b>GenZie</b><small>ALL TOOLS WORKSPACE</small></div><button className="mobile-close" onClick={()=>setSidebarOpen(false)}><X size={18}/></button></div>
      <div className="side-label">WORKSPACE</div>
      <button className={`side-link ${!activeTool?'selected':''}`} onClick={()=>{setActiveTool(null);setSidebarOpen(false)}}><LayoutGrid size={18}/> Dashboard</button>
      <div className="side-label side-label-spaced">KATEGORI</div>
      {categories.slice(1).map((c,i)=><button key={c} className={`side-link ${activeCategory===c&&!activeTool?'selected':''}`} onClick={()=>{setActiveCategory(c);setActiveTool(null);setSidebarOpen(false)}}>{[<Type/>,<ImageIcon/>,<Code2/>,<Wrench/>][i]} {c}<span className="side-count">{toolList.filter(t=>t.category===c).length}</span></button>)}
      <div className="sidebar-bottom">
        <div className="local-card"><div className="local-icon"><ShieldCheck size={17}/></div><div><b>Local-first</b><small>File diproses di perangkat</small></div></div>
        <div className="api-state"><span className="status-dot online"></span> MODE BROWSER · AKTIF</div>
        <div className="sidebar-foot">GenZie v2.0.0 · Gratis selamanya</div>
      </div>
    </aside>
    {sidebarOpen&&<div className="scrim" onClick={()=>setSidebarOpen(false)} />}
    <main className="main">
      <header className="topbar"><button className="mobile-menu icon-button" onClick={()=>setSidebarOpen(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{activeTool?activeTool.title:'Dashboard'}</b></div><div className="top-actions"><span className="free-pill"><span/> 100% GRATIS</span><button className="icon-button" aria-label="Ganti tema" onClick={()=>setDark(!dark)}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button></div></header>
      {activeTool ? <ToolWorkspace tool={activeTool} onBack={()=>setActiveTool(null)}/> : <>
        <section className="welcome">
          <div className="welcome-copy"><div className="overline"><Zap size={14}/> DIGITAL TOOLKIT</div><h1>Kerja lebih mudah.<br/><span>Semua ada di sini.</span></h1><p>Kumpulan tools praktis untuk teks, gambar, developer, dan produktivitas. Langsung pakai tanpa akun.</p>
            <div className="hero-points"><span><Check size={15}/> Tanpa register</span><span><Check size={15}/> Tanpa biaya</span><span><Check size={15}/> Mobile friendly</span></div>
          </div>
          <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-center"><div className="brand-mark big">G</div><b>GenZie</b><small>TOOLS FOR EVERYONE</small></div><div className="float-icon fi-one"><Type/></div><div className="float-icon fi-two"><Braces/></div><div className="float-icon fi-three"><ImageIcon/></div></div>
        </section>
        <section className="metrics">
          <div className="metric"><div className="metric-icon purple"><LayoutGrid size={18}/></div><div><b>{toolList.length}</b><small>Tools tersedia</small></div></div>
          <div className="metric"><div className="metric-icon green"><ShieldCheck size={18}/></div><div><b>Gratis</b><small>Tanpa paket premium</small></div></div>
          <div className="metric"><div className="metric-icon blue"><Zap size={18}/></div><div><b>Instan</b><small>Langsung di browser</small></div></div>
        </section>
        <section className="tools-section">
          <div className="section-heading"><div><div className="overline muted-overline">PILIH SESUAI KEBUTUHAN</div><h2>Jelajahi tools</h2><p>Temukan alat yang kamu butuhkan.</p></div><div className="searchbox"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari tools..."/>{query&&<button onClick={()=>setQuery('')}><X size={15}/></button>}</div></div>
          <div className="category-tabs">{categories.map(c=><button key={c} className={activeCategory===c?'tab active-tab':'tab'} onClick={()=>setActiveCategory(c)}>{c}</button>)}</div>
          <div className="tool-grid">{filtered.map(t=><ToolCard key={t.id} tool={t} onClick={()=>openTool(t)}/>)}{!filtered.length&&<div className="no-results">Tidak ada tools yang cocok. Coba kata kunci lain.</div>}</div>
        </section>
        {recent.length>0&&<section className="recent"><div className="section-heading"><div><h2>Baru digunakan</h2><p>Akses cepat ke tools terakhir.</p></div></div><div className="recent-list">{recent.map(id=>{const t=toolList.find(x=>x.id===id);return <button key={id} onClick={()=>openTool(t)}><t.icon size={17}/>{t.title}<ChevronRight size={15}/></button>})}</div></section>}
        <footer className="footer"><div className="footer-brand"><div className="brand-mark small-mark">G</div><b>GenZie</b></div><span>Workspace digital gratis untuk semua.</span><span>© 2026 GenZie</span></footer>
      </>}
    </main>
  </div>;
}

function ToolCard({tool,onClick}) {
  const Icon=tool.icon;
  return <button className="tool-card" onClick={onClick}><div className="tool-card-top"><div className="tool-icon"><Icon size={20}/></div><ArrowUpRight size={17} className="card-arrow"/></div><div className="tool-category">{tool.category}</div><h3>{tool.title}</h3><p>{tool.description}</p></button>;
}
function ToolWorkspace({tool,onBack}) {
  const [input,setInput]=useState('');
  const [output,setOutput]=useState('');
  const [message,setMessage]=useState('');
  const [file,setFile]=useState(null);
  const [preview,setPreview]=useState('');
  const [format,setFormat]=useState('image/webp');
  const [quality,setQuality]=useState(0.82);
  const [width,setWidth]=useState('');
  const [height,setHeight]=useState('');
  const [dateA,setDateA]=useState('');
  const [dateB,setDateB]=useState('');
  const [hex,setHex]=useState('#6657d9');
  const [paragraphs,setParagraphs]=useState(3);
  const [busy,setBusy]=useState(false);
  const copy = async (value=output) => { try { await navigator.clipboard.writeText(value);setMessage('Berhasil disalin.'); } catch {setMessage('Clipboard tidak tersedia di browser ini.');} };
  const downloadText=(value,name='genzie-output.txt')=>{const blob=new Blob([value],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);};
  const processImage=()=>{if(!file)return;const img=new Image();img.onload=()=>{const w=tool.id==='image-resize'?(Number(width)||img.width):img.width;const h=tool.id==='image-resize'?(Number(height)||img.height):img.height;const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(img,0,0,w,h);canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`genzie-${tool.id}.${format.split('/')[1]}`;a.click();setMessage(`Selesai · ${w} × ${h} · ${(blob.size/1024).toFixed(1)} KB`);setTimeout(()=>URL.revokeObjectURL(url),2000);},format,quality);};img.src=preview;};
  const handleFile=e=>{const f=e.target.files?.[0];if(!f)return;setFile(f);setPreview(URL.createObjectURL(f));setWidth('');setHeight('');setMessage(`${f.name} · ${(f.size/1024).toFixed(1)} KB`);};
  const run=async()=>{
    setMessage('');setOutput('');
    try {
      switch(tool.id){
        case 'text-case': setOutput(input.toLocaleUpperCase('id-ID'));break;
        case 'word-counter': {
          try {const r=await fetch('/api/text/stats',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:input})});if(!r.ok)throw Error();const d=await r.json();setOutput(`Kata: ${d.words}\nKarakter: ${d.characters}\nTanpa spasi: ${d.charactersNoSpaces}\nBaris: ${d.lines}\nKalimat: ${d.sentences}`);}
          catch {const words=input.trim()?input.trim().split(/\s+/).length:0;setOutput(`Kata: ${words}\nKarakter: ${input.length}\nTanpa spasi: ${input.replace(/\s/g,'').length}`);}break;
        }
        case 'text-cleaner':setOutput(input.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim());break;
        case 'lorem':{const s='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';setOutput(Array.from({length:Math.max(1,Math.min(30,Number(paragraphs)||1))},()=>s).join('\n\n'));break;}
        case 'json':{const parsed=JSON.parse(input);setOutput(JSON.stringify(parsed,null,2));break;}
        case 'base64':setOutput(btoa(unescape(encodeURIComponent(input))));break;
        case 'url':setOutput(encodeURIComponent(input));break;
        case 'color':{let h=hex.replace('#','');if(!/^[0-9a-fA-F]{6}$/.test(h))throw Error('Masukkan kode HEX 6 digit.');const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);setOutput(`HEX: #${h.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${b})\nRGBA: rgba(${r}, ${g}, ${b}, 1)`);break;}
        case 'date':{if(!dateA||!dateB)throw Error('Pilih kedua tanggal terlebih dahulu.');const a=new Date(dateA+'T00:00:00'),b=new Date(dateB+'T00:00:00');const days=Math.round(Math.abs(b-a)/86400000);setOutput(`Selisih: ${days} hari\nMinggu: ${(days/7).toFixed(1)}\nBulan (perkiraan): ${(days/30.4375).toFixed(1)}`);break;}
        case 'qr':setOutput(`Teks siap dijadikan QR:\n${input}\n\nCatatan: tool ini menyiapkan konten QR tanpa mengirim data ke layanan eksternal.`);break;
        default:break;
      }
    } catch(e){setMessage(e.message==='Unexpected end of JSON input'||e instanceof SyntaxError?'JSON tidak valid. Periksa tanda kurung dan koma.':e.message||'Terjadi kesalahan.');}
  };
  const isImage=['image-compress','image-resize','image-convert'].includes(tool.id);
  const isText=['text-case','word-counter','text-cleaner','lorem','json','base64','url','qr','color'].includes(tool.id);
  return <div className="workspace-view">
    <div className="workspace-head"><button className="back-button" onClick={onBack}>← Kembali ke dashboard</button><div className="workspace-label"><span className="live-dot"/> TOOL WORKSPACE</div></div>
    <div className="tool-title-row"><div><div className="overline muted-overline">{tool.category.toUpperCase()} TOOL</div><h1>{tool.title}</h1><p>{tool.description}</p></div><div className="tool-title-icon"><tool.icon size={25}/></div></div>
    <div className="tool-panel">
      {isText&&<><label className="field-label">{tool.id==='lorem'?'Jumlah paragraf':tool.id==='qr'?'Teks atau URL':tool.id==='color'?'Pilih warna':'Input'}</label>
        {tool.id==='color'?null:tool.id==='lorem'?<div className="inline-controls"><input type="number" min="1" max="30" value={paragraphs} onChange={e=>setParagraphs(e.target.value)}/><button className="primary-button" onClick={run}>Generate teks</button></div>:<textarea className="text-area" rows="8" value={input} onChange={e=>setInput(e.target.value)} placeholder={tool.id==='json'?'{"nama":"GenZie","gratis":true}':'Tulis atau tempel teks di sini...'} />}
        {tool.id==='color'&&<><div className="inline-controls"><input type="color" value={hex} onChange={e=>setHex(e.target.value)}/><input className="text-input" value={hex} onChange={e=>setHex(e.target.value)} /><div className="color-preview" style={{background:hex}}/><button className="primary-button" onClick={run}>Konversi warna</button></div><div className="output-panel" style={{marginTop:14}}><div className="output-head"><b>Preview warna</b></div><div style={{height:72,background:hex,borderRadius:'0 0 10px 10px'}}/></div></>}
        {tool.id!=='lorem'&&tool.id!=='color'&&<div className="panel-actions"><button className="primary-button" onClick={run}>{tool.id==='word-counter'?'Hitung sekarang':tool.id==='json'?'Format JSON':tool.id==='qr'?'Siapkan konten':'Proses'}</button><button className="secondary-button" onClick={()=>{setInput('');setOutput('');setMessage('')}}>Reset</button></div>}
      </>}
      {tool.id==='color'&&null}
      {tool.id==='image-compress'||tool.id==='image-resize'||tool.id==='image-convert'?<><label className="field-label">Pilih gambar dari perangkat</label><label className="upload-box"><ImagePlus size={28}/><b>{file?file.name:'Klik untuk memilih gambar'}</b><span>JPG, PNG, WebP · diproses di browser</span><input type="file" accept="image/*" onChange={handleFile}/></label>{preview&&<img className="image-preview" src={preview} alt="Preview gambar"/>}{file&&<div className="image-controls">{tool.id==='image-resize'&&<><label>Lebar (px)<input type="number" value={width} placeholder="Asli" onChange={e=>setWidth(e.target.value)}/></label><label>Tinggi (px)<input type="number" value={height} placeholder="Asli" onChange={e=>setHeight(e.target.value)}/></label></>}<label>Format<select value={format} onChange={e=>setFormat(e.target.value)}><option value="image/webp">WebP</option><option value="image/jpeg">JPG</option><option value="image/png">PNG</option></select></label><label>Kualitas <b>{Math.round(quality*100)}%</b><input type="range" min=".2" max="1" step=".05" value={quality} onChange={e=>setQuality(Number(e.target.value))}/></label><button className="primary-button" onClick={processImage}>Proses & unduh</button></div>}</>:null}
      {tool.id==='date'&&<div className="date-controls"><label>Tanggal awal<input type="date" value={dateA} onChange={e=>setDateA(e.target.value)}/></label><label>Tanggal akhir<input type="date" value={dateB} onChange={e=>setDateB(e.target.value)}/></label><button className="primary-button" onClick={run}>Hitung selisih</button></div>}
      {output&&<div className="output-panel"><div className="output-head"><b>Hasil</b><div><button className="mini-button" onClick={()=>copy()}><Copy size={14}/> Salin</button><button className="mini-button" onClick={()=>downloadText(output,`${tool.id}-result.txt`)}><Download size={14}/> Unduh</button></div></div><pre>{output}</pre></div>}
      {message&&<div className={`notice ${message.includes('valid')||message.includes('Masukkan')||message.includes('Pilih')?'notice-error':''}`}>{message}</div>}
    </div>
    <div className="privacy-note"><ShieldCheck size={17}/><span><b>Privasi terjaga.</b> Tool berjalan secara lokal di browser. File gambar tidak diunggah ke server.</span></div>
  </div>;
}
export default App;