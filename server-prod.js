<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>MMN</title><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%238b7bff'/%3E%3Cpath d='M12 9v14l11-7z' fill='%23140e40'/%3E%3C/svg%3E"><meta name="theme-color" content="#0b1020"><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/icon-192.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=Hanken+Grotesk:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#0b1020;--bg2:#10162b;--panel:#141b33;--raise:#1d2547;--line:#27305a;--text:#edf0ff;--dim:#8f99c4;--acc:#8b7bff;--acc2:#bdb3ff;--live:#ff4d6d;--err:#ff7a8a;--ok:#5fd6a0;
--fd:"Bricolage Grotesque","Avenir Next","Segoe UI Variable Display",system-ui,sans-serif;--fb:"Hanken Grotesk",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
*{box-sizing:border-box}[hidden]{display:none!important}
html{font-size:16px}@media(min-width:1700px){html{font-size:19px}}
html,body{margin:0}
body{height:100dvh;display:flex;flex-direction:column;overflow:hidden;background:var(--bg);color:var(--text);font:400 1rem/1.45 var(--fb);padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer;border:1px solid var(--line);background:var(--panel);border-radius:12px;padding:.55rem .9rem;transition:background .15s,border-color .15s}
button:hover{background:var(--raise);border-color:#3b4682}
button.pri{background:var(--acc);border-color:var(--acc);color:#140e40;font-weight:600}
button.pri:hover{background:var(--acc2);border-color:var(--acc2)}
button.big{padding:.8rem 1.2rem;font-weight:600}
.ib{display:grid;place-items:center;width:2.6rem;height:2.6rem;padding:0}
.i{width:1.2rem;height:1.2rem}
:focus-visible{outline:3px solid var(--acc2);outline-offset:2px}
.top{display:flex;align-items:center;gap:1rem;padding:.8rem 1.25rem;border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:.6rem;font:700 1.45rem/1 var(--fd);letter-spacing:-.02em;color:var(--text);text-decoration:none}
.mark{width:2rem;height:2rem;border-radius:.65rem;background:var(--acc);display:grid;place-items:center;color:#140e40}
.src{flex:1;max-width:46rem;margin:0 auto;display:flex;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:.25rem}
.src:focus-within{border-color:var(--acc)}
.src input{flex:1;min-width:0;background:none;border:0;outline:0;padding:.4rem 1rem}
.src button{border:0;border-radius:999px}
.tools{display:flex;gap:.5rem;align-items:center}
#acc{font-size:.8rem;color:var(--dim);white-space:nowrap}#acc a{color:var(--acc2);margin-left:.35rem}#acc.soon #accT{color:var(--err)}#accT{color:var(--dim);margin-left:0!important}#meM{display:none}
@media(max-width:700px){#accT{display:none}#meM{display:inline}}
main{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) clamp(21rem,29vw,30rem);gap:1.25rem;padding:1.25rem}
.stage{display:flex;flex-direction:column;gap:1rem;min-width:0;min-height:0}
#vwrap{position:relative;aspect-ratio:16/9;width:min(100%,calc((100dvh - 11.5rem)*16/9));margin:0 auto;background:#000;border-radius:1.25rem;overflow:hidden;box-shadow:0 0 0 1px var(--line)}
video{display:block;width:100%;height:100%;background:#000}
.rp{display:none;font-weight:700;font-size:.78rem;letter-spacing:.2px}body.pl #rw,body.pl #ff{display:grid}body.lv #rw30,body.lv #golive{display:grid}
#golive{color:var(--live)}#golive.on{background:var(--live);color:#fff;border-color:var(--live)}
#hand{display:none}body.pl #hand{display:grid}#hqr svg{display:block;width:100%;height:auto;border-radius:.6rem}#vwrap{touch-action:pan-y}#vwrap:fullscreen,#vwrap:-webkit-full-screen{touch-action:none}
#live.late{background:#3a4170;cursor:pointer}#live{cursor:default}
#tsbar{position:absolute;z-index:3;left:.9rem;right:.9rem;bottom:3.4rem;display:flex;align-items:center;gap:.6rem;transition:opacity .25s}
#tsbar[hidden]{display:none}#vwrap:not(.act):not(.paused) #tsbar{opacity:0;pointer-events:none}
#tsr{flex:1;accent-color:var(--live);height:1.4rem;margin:0}#tsl{font:700 .75rem/1 var(--fd);background:#000a;color:#fff;padding:.3rem .5rem;border-radius:.4rem;min-width:3.2rem;text-align:center}
#gtoast{position:absolute;z-index:4;left:50%;top:42%;transform:translate(-50%,-50%);background:#000b;color:#fff;font:700 1rem/1.2 var(--fd);padding:.7rem 1.1rem;border-radius:.8rem;pointer-events:none;max-width:80%;text-align:center}
#live{position:absolute;z-index:2;top:.9rem;left:.9rem;background:var(--live);color:#fff;font:700 .8rem/1 var(--fd);padding:.4rem .65rem;border-radius:.5rem}
#status{position:absolute;z-index:3;top:.9rem;left:50%;transform:translateX(-50%);max-width:calc(100% - 7rem);background:rgba(11,16,32,.9);border:1px solid var(--line);padding:.45rem 1rem;border-radius:999px;font-size:.9rem;pointer-events:none;display:none}
#status.busy::before{content:"";display:inline-block;width:.8em;height:.8em;margin-right:.6em;border:2px solid var(--acc2);border-right-color:transparent;border-radius:50%;animation:spin .8s linear infinite;vertical-align:-.1em}
#welcome{position:absolute;inset:0;z-index:1;display:grid;place-items:center;background:var(--bg2);padding:1.5rem;text-align:center}
.wc{max-width:34rem;animation:rise .6s ease both}
.wc h2{margin:0 0 .8rem;font:700 clamp(1.7rem,3.4vw,2.7rem)/1.05 var(--fd);letter-spacing:-.03em}
.wc p{margin:0 0 1.4rem;color:var(--dim)}
.wb{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center;margin-bottom:1.2rem}
.wc small{color:var(--dim);opacity:.8}
.now{display:flex;align-items:center;gap:1rem;width:min(100%,calc((100dvh - 11.5rem)*16/9));margin:0 auto}
.meta{flex:1;min-width:0}
.meta h2{margin:0;font:700 1.4rem/1.15 var(--fd);letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.meta p{margin:.15rem 0 0;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ctl{display:flex;gap:.5rem}
.lg{position:relative;flex:none;display:grid;place-items:center;width:3rem;height:3rem;border-radius:.8rem;background:#222b58;color:var(--acc2);font:700 1.1rem var(--fd);overflow:hidden}
.lg::before{content:attr(data-ini)}
.lg img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:.35rem;background:#0b1020;opacity:0;transition:opacity .2s}
.lg img.ok{opacity:1}
#nlogo{width:3.5rem;height:3.5rem}
.panel{display:flex;flex-direction:column;min-height:0;background:var(--panel);border:1px solid var(--line);border-radius:1.25rem;overflow:hidden}
.find{position:relative;margin:.9rem .9rem .5rem}
.find .i{position:absolute;left:.9rem;top:50%;transform:translateY(-50%);color:var(--dim)}
.find input{width:100%;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:.7rem 1rem .7rem 2.6rem}
.find input:focus{border-color:var(--acc);outline:0}
.chips{display:flex;gap:.5rem;overflow-x:auto;padding:.25rem .9rem .5rem;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chip{flex:none;border-radius:999px;padding:.35rem .85rem;font-size:.9rem;color:var(--dim)}
.chip.on{background:var(--acc);border-color:var(--acc);color:#140e40;font-weight:600}
.bar{display:flex;gap:.75rem;align-items:center;padding:.25rem .9rem .6rem;color:var(--dim);font-size:.85rem}
.bar select{flex:1;min-width:0;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:.4rem .6rem}
#list{flex:1;overflow:auto;margin:0;padding:0 0 .5rem;list-style:none;overscroll-behavior:contain}
#list li{display:grid;grid-template-columns:auto 1fr auto;gap:.8rem;align-items:center;margin:.1rem .5rem;padding:.55rem .6rem;border-radius:.9rem;cursor:pointer}
#list li:hover{background:var(--raise)}
#list li.on{background:var(--raise);box-shadow:inset 0 0 0 1px var(--acc)}
#list li:focus-visible{outline-offset:-3px}
#list li#more{display:block;text-align:center;color:var(--acc2);font-weight:600}
.n{min-width:0;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.n small{display:block;color:var(--dim);font-weight:400;overflow:hidden;text-overflow:ellipsis}
.act{display:flex;align-items:center;gap:.25rem}
.fav{background:none;border:0;padding:.3rem .5rem;font-size:1.15rem;color:var(--dim);border-radius:8px}
.fav.is{color:#ffc857}
.eq{display:flex;gap:2px;align-items:flex-end;height:.9rem}
.eq b{width:3px;background:var(--acc2);border-radius:2px;animation:eq 1s ease-in-out infinite}
.eq b:nth-child(2){animation-delay:.2s}.eq b:nth-child(3){animation-delay:.4s}
#empty{margin:auto;padding:2rem;text-align:center;color:var(--dim);max-width:20rem}
dialog{background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:1.25rem;padding:1.5rem;width:min(30rem,92vw)}
dialog::backdrop{background:rgba(5,8,20,.7);backdrop-filter:blur(6px)}
dialog h3{margin:0 0 1rem;font:700 1.3rem var(--fd);letter-spacing:-.02em}
.fld{display:grid;gap:.3rem;margin-bottom:.8rem;color:var(--dim);font-size:.85rem}
.fld input,.fld select,dialog textarea{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:.7rem .9rem;font-size:1rem}
dialog textarea{width:100%;height:14rem;font:.85rem ui-monospace,Menlo,monospace}
.row{display:flex;gap:.75rem}.row>*{flex:1}
.chk{display:flex;gap:.5rem;align-items:center;color:var(--dim);font-size:.9rem}
#xmsg{min-height:1.4em;color:var(--dim);font-size:.9rem}
.acts{display:flex;gap:.6rem;justify-content:flex-end;margin-top:1rem}
.tabs{display:flex;gap:.25rem;padding:.7rem .9rem 0;border-bottom:1px solid var(--line)}
.tabs button{flex:1;border:0;background:none;border-radius:10px 10px 0 0;padding:.6rem .3rem;color:var(--dim);font-weight:600;border-bottom:3px solid transparent}
.tabs button:hover{background:var(--raise)}
.tabs button.on{color:var(--text);border-bottom-color:var(--acc)}
#back{padding:.35rem .7rem;font-size:.85rem}
#list.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.5rem,1fr));gap:.9rem .7rem;padding:.6rem .9rem 1rem;align-content:start}
#list.grid li{display:block;margin:0;padding:0;background:none!important;box-shadow:none!important}
.poster{position:relative;display:grid;place-items:center;aspect-ratio:2/3;border-radius:.8rem;background:#222b58;color:var(--acc2);font:700 1.6rem var(--fd);overflow:hidden;margin-bottom:.4rem}
.poster::before{content:attr(data-ini)}
.poster img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .2s}
.poster img.ok{opacity:1}
.poster .fav{position:absolute;z-index:1;top:.25rem;right:.25rem;background:rgba(11,16,32,.75);padding:.15rem .4rem;font-size:1rem}
.card:hover .poster,.card:focus-visible .poster,.card.on .poster{box-shadow:0 0 0 2px var(--acc)}
.card .n{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;font-size:.88rem}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes rise{from{opacity:0;transform:translateY(14px)}}
@keyframes eq{0%,100%{height:25%}50%{height:100%}}
@media(max-width:900px){
 .top{flex-wrap:wrap;gap:.6rem;padding:.6rem .8rem}
 .src{order:3;flex-basis:100%;max-width:none}.tools{margin-left:auto}
 main{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:.75rem;padding:.75rem}
 #vwrap,.now{width:100%}#vwrap{border-radius:1rem}
 #nlogo{width:2.6rem;height:2.6rem}.meta h2{font-size:1.15rem}
 .ctl #pip{display:none}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
video.islive::-webkit-media-controls-timeline,video.islive::-webkit-media-controls-time-remaining-display{display:none}
#dbg{position:absolute;left:8px;bottom:56px;right:8px;margin:0;padding:6px 8px;background:rgba(0,0,0,.72);color:#9ff0c0;font:12px/1.4 ui-monospace,Consolas,monospace;white-space:pre-wrap;border-radius:8px;pointer-events:none;z-index:5}
:root{color-scheme:dark}
#status.err{border-color:var(--err);border-radius:1rem;pointer-events:auto;line-height:1.35;text-align:center;max-height:8rem;overflow:auto}
#status.err.rt{cursor:pointer}#status.err.rt::after{content:"Tap to try again";display:block;margin-top:.35rem;color:var(--acc2);font-weight:600}
@keyframes sh{to{background-position:-200% 0}}
.sk{cursor:default!important}.sk .lg,.sk .n b,.sk .n small{background:linear-gradient(90deg,#1d2547 25%,#27305a 50%,#1d2547 75%) 0 0/200% 100%;animation:sh 1.2s linear infinite;border-radius:.6rem}
.sk .n b{display:block;height:.9rem;width:70%}.sk .n small{height:.6rem;width:40%;margin-top:.4rem}
#empty .pri{margin-top:.8rem}
#cw{margin:0 0 1.2rem;text-align:left}#cw h3{margin:0 0 .5rem;font:700 1rem var(--fd);color:var(--dim)}
#cw button{display:flex;align-items:center;gap:.7rem;width:100%;margin:0 0 .4rem;padding:.5rem .7rem;text-align:left;border-radius:.9rem}
#cw .n{flex:1}#cw .pg{display:block;height:3px;margin-top:.3rem;background:var(--line);border-radius:2px;overflow:hidden}#cw .pg b{display:block;height:100%;background:var(--acc)}
.keys{display:grid;grid-template-columns:auto 1fr;gap:.5rem 1rem;margin:0}.keys dt{font:600 .85rem ui-monospace,Menlo,monospace;background:var(--bg);border:1px solid var(--line);border-radius:.5rem;padding:.15rem .5rem;justify-self:start}.keys dd{margin:0;color:var(--dim);align-self:center}
#list li:focus-visible{background:var(--raise);box-shadow:inset 0 0 0 3px var(--acc2)}
@media(pointer:coarse){#kb{display:none}}
@media(min-width:1700px){main{grid-template-columns:minmax(0,1fr) clamp(28rem,32vw,38rem)}#list li{padding:.75rem .8rem;margin:.15rem .6rem}.lg{width:3.6rem;height:3.6rem}:focus-visible{outline-width:4px}.chip{padding:.5rem 1.1rem}}
@media(max-width:900px){.now{flex-wrap:wrap}.meta{flex:1 1 calc(100% - 4rem)}.ctl{flex:1 1 100%;overflow-x:auto;scrollbar-width:none;padding-bottom:.2rem}.ctl::-webkit-scrollbar{display:none}.ctl .ib{flex:none;width:2.4rem;height:2.4rem}#cw button:nth-of-type(n+3){display:none}.wc h2{font-size:1.5rem}}
@media(max-width:560px){.brand{font-size:1.2rem}.mark{width:1.7rem;height:1.7rem}.tools{gap:.35rem}.tools .ib{width:2.3rem;height:2.3rem}#xt{padding:.45rem .7rem;font-size:.9rem}.top{padding:.5rem .7rem}}
.acts{flex-wrap:wrap}
#exb{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap;padding:.6rem 1.25rem;background:#3a2c14;border-bottom:1px solid #7a5a22;color:#ffd9a0;font-size:.9rem}
#exb span{flex:1;min-width:12rem}#exb button{padding:.35rem .8rem;font-size:.85rem}
@media(min-width:901px){body.hasb #vwrap,body.hasb .now{width:min(100%,calc((100dvh - 15rem)*16/9))}}
.lbl{display:none}
.mm{position:relative}.mm summary{list-style:none;cursor:pointer;border:1px solid var(--line);background:var(--panel);border-radius:12px}.mm summary::-webkit-details-marker{display:none}.mm summary:hover{background:var(--raise);border-color:#3b4682}
.mm .menu{display:none;position:absolute;right:0;top:calc(100% + .4rem);z-index:20;min-width:15rem;flex-direction:column;gap:.15rem;background:var(--panel);border:1px solid var(--line);border-radius:1rem;padding:.4rem;box-shadow:0 14px 40px #000a}
.mm[open] .menu{display:flex}.ctl .mm .menu{top:auto;bottom:calc(100% + .4rem)}
.mm .menu .ib{display:flex;align-items:center;justify-content:flex-start;gap:.7rem;width:auto;height:auto;padding:.65rem .8rem;border:0;background:none;white-space:nowrap}.mm .menu .ib:hover{background:var(--raise)}
.mm .lbl{display:inline;font-weight:500}
.mm .menu #pip,.mm .menu #hand{display:flex}body:not(.pl) .mm .menu #hand{display:none}
#thr{display:grid}body.theatre #thr{background:var(--acc);border-color:var(--acc);color:#140e40}
@media(min-width:901px){body.theatre main{grid-template-columns:minmax(0,1fr)}body.theatre .panel{display:none}body.theatre #vwrap,body.theatre .now{width:min(100%,calc((100dvh - 9rem)*16/9))}body.theatre.hasb #vwrap,body.theatre.hasb .now{width:min(100%,calc((100dvh - 12rem)*16/9))}}
@media(max-width:900px){#thr{display:none}.mm .menu #pip{display:none}.ctl{overflow:visible;flex-wrap:wrap;justify-content:flex-end;gap:.3rem}.ctl .ib{width:2.3rem;height:2.3rem}.ctl .mm .menu{right:0}}
@media(max-width:900px){#welcome{overflow:auto;padding:.8rem}.wc h2{margin-bottom:.6rem}.wc>p,.wc small{display:none}.wb{margin-bottom:0}.wb .big{padding:.55rem .9rem;font-size:.9rem}#cw{margin-bottom:0}}
#welcome{position:static;grid-column:1/-1;min-height:0;border:1px solid var(--line);border-radius:1.25rem}
#welcome:not([hidden])~.panel{display:none}
body.browse .stage{display:none}
body.browse main{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
body.browse .panel{width:100%;max-width:92rem;margin:0 auto}
body.browse #list:not(.grid){display:grid;grid-template-columns:repeat(auto-fill,minmax(19rem,1fr));gap:.1rem .5rem;align-content:start;padding:.4rem .5rem 1rem}
body.browse #list.grid{grid-template-columns:repeat(auto-fill,minmax(9.5rem,1fr));gap:1.1rem .9rem}
#list li#more{grid-column:1/-1}
body.browse .tabs{padding:.9rem 1.2rem 0}body.browse .find{margin:.9rem 1.2rem .5rem}body.browse .chips,body.browse .bar{padding-inline:1.2rem}
.panel #cw{margin:0;padding:.7rem 1.2rem 0;text-align:left}.panel #cw h3{margin:0 0 .5rem;font:700 .95rem var(--fd);color:var(--dim)}
.cwr{display:flex;gap:.6rem;overflow-x:auto;padding-bottom:.5rem;scrollbar-width:thin}
#cw .cwr button{flex:0 0 17rem;width:17rem;margin:0}
body.watch .panel #cw,body.browse #vback{display:none}
body.watch #vback{display:grid}
@media(max-width:900px){#cw .cwr button:nth-of-type(n+3){display:flex}#cw .cwr button{flex-basis:14rem;width:14rem}body.browse #list:not(.grid){grid-template-columns:1fr}body.browse #list.grid{grid-template-columns:repeat(auto-fill,minmax(6.5rem,1fr))}body.browse .tabs{padding:.7rem .9rem 0}body.browse .find{margin:.7rem .9rem .4rem}body.browse .chips,body.browse .bar{padding-inline:.9rem}}
@media(min-width:1700px){body.browse #list:not(.grid){grid-template-columns:repeat(auto-fill,minmax(24rem,1fr))}body.browse .panel{max-width:120rem}}
body>#status{position:fixed;top:4.8rem;left:50%;transform:translateX(-50%);z-index:30;max-width:min(36rem,92vw)}
/* wrappers are transparent unless the sidebar layout is active */
.side,.cont{display:contents}
.tabs{order:1}#cw{order:2}.find{order:3}.chips{order:4}.bar{order:5}#list{order:6}#empty{order:7}
.chip span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.chip em{display:none;font-style:normal;opacity:.7;font-size:.8rem}
.chip:nth-child(n+15){display:none}
#ctitle{display:none;margin:0;font:700 1.35rem var(--fd);letter-spacing:-.02em;color:var(--text);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#acc{display:flex;align-items:center;gap:.5rem}#acc a{margin:0}
#accT{padding:.35rem .8rem;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--text)!important;text-decoration:none;font-size:.82rem}
#acc.soon #accT{border-color:var(--err);color:var(--err)!important}
#meM{color:var(--dim);text-decoration:none;font-size:.82rem}
.card:focus-visible{outline:0}
@media(min-width:901px){
 body.browse .panel{display:grid;grid-template-columns:clamp(14.5rem,17vw,20rem) minmax(0,1fr);max-width:none;margin:0}
 body.browse .side{display:flex;flex-direction:column;min-height:0;background:var(--bg2);border-right:1px solid var(--line)}
 body.browse .cont{display:flex;flex-direction:column;min-height:0;min-width:0}
 body.browse .side .find{order:0;margin:.9rem .8rem .4rem}
 body.browse .side .tabs{flex-direction:column;gap:.15rem;padding:.3rem .6rem;border-bottom:1px solid var(--line);flex:none}
 body.browse .side .tabs button{flex:none;text-align:left;border:0;border-radius:10px;padding:.62rem .8rem;font-size:.98rem}
 body.browse .side .tabs button.on{background:var(--raise);color:var(--text);box-shadow:inset 3px 0 0 var(--acc)}
 body.browse .side .chips{flex:1;min-height:0;flex-direction:column;flex-wrap:nowrap;gap:.1rem;overflow-x:hidden;overflow-y:auto;padding:.5rem .6rem 1rem;scrollbar-width:thin}
 body.browse .side .chips::before{content:"Categories";padding:.2rem .8rem .35rem;font:700 .72rem var(--fb);letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}
 body.browse .side .chip,body.browse .side .chip:nth-child(n+15){display:flex;justify-content:space-between;align-items:center;gap:.6rem;width:100%;border:0;background:none;border-radius:10px;padding:.5rem .8rem;font-size:.92rem;text-align:left}
 body.browse .side .chip:hover{background:var(--raise)}
 body.browse .side .chip.on{background:var(--raise);color:var(--text);box-shadow:inset 3px 0 0 var(--acc)}
 body.browse .side .chip em{display:inline}
 body.browse .cont .bar{order:0;padding:1rem 1.4rem .3rem;gap:1rem;font-size:.9rem}
 body.browse .cont .bar #grp{display:none}body.browse #ctitle{display:block}body.browse #count{margin-left:auto;white-space:nowrap}
 body.browse .panel #cw{padding:.5rem 1.4rem 0}
 body.browse #cw .cwr button{flex-basis:15rem;width:15rem}
 body.browse #list:not(.grid){grid-template-columns:repeat(auto-fill,minmax(17rem,1fr));padding:.4rem 1rem 1rem}
 body.browse #list.grid{grid-template-columns:repeat(auto-fill,minmax(10.5rem,1fr));gap:1.2rem 1rem;padding:.7rem 1.4rem 1.4rem}
 body.browse .panel :focus-visible{outline-width:2px;outline-offset:-2px}
}
@media(min-width:1700px){body.browse .panel{grid-template-columns:clamp(18rem,16vw,24rem) minmax(0,1fr)}body.browse #list.grid{grid-template-columns:repeat(auto-fill,minmax(12.5rem,1fr))}body.browse .side .chip{font-size:1.02rem}body.browse .panel :focus-visible{outline-width:3px}}
.scope{order:3;display:flex;gap:.2rem;padding:.15rem;margin:0 .9rem .4rem;border:1px solid var(--line);border-radius:999px;background:var(--bg)}
.scope button{flex:1;border:0;background:none;border-radius:999px;padding:.3rem .5rem;font-size:.78rem;font-weight:600;color:var(--dim)}
.scope button.on{background:var(--raise);color:var(--text)}
@media(min-width:901px){body.browse .side .scope{order:0;margin:0 .8rem .5rem}body.browse .side .chips[data-gs]::before{content:"Results in"}}
/* UX pass */
.audc{position:absolute;z-index:4;top:.9rem;right:.9rem;background:rgba(11,16,32,.9);border:1px solid var(--line);border-radius:10px;padding:.45rem .7rem;font-weight:600}
#audbar{position:absolute;z-index:3;left:.9rem;right:.9rem;bottom:3.4rem;display:flex;gap:.6rem;align-items:center;background:#000a;border-radius:.6rem;padding:.3rem .6rem;font-size:.8rem}#audr{flex:1;min-width:0;accent-color:var(--acc)}#audbar{bottom:.7rem;color:#fff}#audbar button{border:0;background:none;padding:.3rem .5rem;min-width:2.2rem}#vwrap:not(.act):not(.paused) #audbar{opacity:0;pointer-events:none}#audbar:focus-within{opacity:1!important}
#aud{position:absolute;z-index:4;top:.9rem;right:.9rem;max-width:45%;background:rgba(11,16,32,.9);border:1px solid var(--line);border-radius:10px;padding:.45rem .6rem;font-weight:600}
#list li .n small.path{color:var(--acc2);font-size:.9rem;font-weight:600;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.top .tools{margin-left:auto}
.panel:has(#q:placeholder-shown) .scope{display:none}
.lg[style],.poster[style]{background:hsl(var(--h) 38% 24%);color:hsl(var(--h) 90% 85%)}
.lg::before{font-size:.9em}
@media(max-width:900px){
 body.watch .src{display:none}
 body.watch .now{gap:.5rem}
 body.watch #nlogo{display:none}
 body.watch .meta{flex:1 1 calc(100% - 3.5rem)}
 body.watch .panel .tabs{padding-top:.2rem}
 body.watch .panel .find{margin:.5rem .7rem .3rem}
 body.watch .panel .find input{padding-block:.5rem}
 body.watch .panel .chips{flex:none;padding-inline:.7rem}
 body.watch .panel:not(:has(.chip:nth-child(15))) .bar:has(#back[hidden]){display:none}
}
</style>
</head>
<body class="browse">
<header class="top">
 <a class="brand" href="/" aria-label="MMN home"><span class="mark"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>MMN</a>
 <div class="tools">
      <span id="acc" hidden><a id="accT" href="/me" title="My access: devices, data used, sign in a TV"></a> <a id="meM" href="/me">My access</a></span>
  <button id="inst" hidden>Install app</button>
    <button id="xt">Xtream login</button>
  <details class="mm"><summary class="ib" aria-label="More options" title="More"><svg class="i" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></summary><div class="menu"><button class="ib" id="kb" title="Keyboard shortcuts (?)" aria-label="Keyboard shortcuts"><span style="font-weight:700">?</span><span class="lbl">Keyboard shortcuts</span></button></div></details>
 </div>
 </header>
<div id="exb" role="status" hidden><span id="exbt"></span><button id="excopy">Copy renewal message</button><button id="exx" aria-label="Dismiss">×</button></div>
<main>
<div id="welcome">
    <div class="wc">
     <h2 id="whead">Your TV, in any browser</h2>
     <p id="wtext">Sign in with your Xtream account. Live HLS and MPEG-TS streams play on phone, tablet, laptop and TV.</p>
     <div class="wb" id="wb">
      <button class="pri big" data-do="xt">Connect Xtream account</button>
      </div>
     <small>MMN plays only what you load. Use accounts you are licensed to watch.</small>
    </div>
   </div>
 <section class="stage">
  <div id="vwrap">
   <video id="v" controls controlslist="nodownload" oncontextmenu="return false" autoplay playsinline webkit-playsinline x-webkit-airplay="allow"></video>
   <span id="live" hidden>● Live</span>
   <div id="tsbar" hidden><input id="tsr" type="range" min="0" max="1000" step="1" value="1000" aria-label="Replay position"><span id="tsl"></span></div>
   <div id="gtoast" role="status" aria-live="polite" hidden></div>
   <pre id="dbg" hidden></pre>
   <div id="status" role="status"></div>
   <select id="aud" aria-label="Audio language" title="Audio language" hidden></select>
   <button id="audb" class="audc" hidden>Audio language</button>
   <select id="audt" class="audc" aria-label="Audio language" hidden></select>
   <div id="audbar" hidden><button id="audp" aria-label="Play or pause">❚❚</button><input id="audr" type="range" min="0" max="1000" aria-label="Position"><span id="audl"></span><button id="audm" aria-label="Mute or unmute">🔊</button><button id="audf" aria-label="Fullscreen">⛶</button></div>
  </div>
  <div class="now">
   <button class="ib" id="vback" aria-label="Back to content" title="Back to content (Esc)"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></button>
   <span class="lg" id="nlogo" data-ini="▶"></span>
   <div class="meta"><h2 id="title">Nothing playing</h2><p id="sub">Choose a channel to start</p></div>
   <div class="ctl">
    <button class="ib rp" id="rw30" title="Back 30 seconds" aria-label="Back 30 seconds"><span>↺30</span></button>
    <button class="ib rp" id="rw" title="Back 10 seconds (← or J)" aria-label="Back 10 seconds"><span>↺10</span></button>
    <button class="ib rp" id="ff" title="Forward 10 seconds (→ or L)" aria-label="Forward 10 seconds"><span>10↻</span></button>
    <button class="ib rp" id="golive" title="Back to live (End)" aria-label="Back to live"><span>LIVE</span></button>
    <button class="ib" id="prev" title="Previous channel (↑)" aria-label="Previous channel"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 20 9 12l10-8zM5 4v16"/></svg></button>
    <button class="ib" id="next" title="Next channel (↓)" aria-label="Next channel"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 4 10 8-10 8zM19 4v16"/></svg></button>
    <button class="ib" id="thr" title="Hide or show the channel list (T)" aria-label="Hide or show the channel list"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/></svg></button>
    <button class="ib" id="fs" title="Fullscreen (F)" aria-label="Fullscreen"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
    <details class="mm"><summary class="ib" aria-label="More player options" title="More"><svg class="i" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></summary><div class="menu"><button class="ib" id="pip" title="Picture in picture (P)" aria-label="Picture in picture"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="11" width="6" height="4" rx="1"/></svg><span class="lbl">Picture in picture</span></button><button class="ib" id="hand" title="Continue on another device" aria-label="Continue on another device"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="14" height="10" rx="2"/><path d="M8 19h2M6 15v4"/><rect x="17" y="9" width="5" height="11" rx="1.5"/></svg><span class="lbl">Continue on another device</span></button></div></details>
                   </div>
  </div>
 </section>
 <aside class="panel">
 <div class="side">
  <div class="find"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="q" type="search" placeholder="Search channels" aria-label="Search channels"></div>
  <div class="scope" id="scope" role="group" aria-label="Search scope" hidden><button data-s="all">Everywhere</button><button data-s="here">This section</button></div>
  <div class="tabs" id="tabs" role="tablist" hidden><button role="tab" data-t="live">Live TV</button><button role="tab" data-t="movies">Movies</button><button role="tab" data-t="series">Series</button><button role="tab" data-t="sports">Sports</button></div>
  <div class="chips" id="chips"></div>
 </div>
 <div class="cont">
  <div class="bar"><button id="back" hidden>← Back</button><h2 id="ctitle"></h2><select id="grp" aria-label="Group"><option value="">All groups</option></select><span id="count"></span></div>
  <div id="cw" hidden></div>
  <ul id="list"></ul>
  <div id="empty">Your channels will appear here once you connect an account.</div>
 </div>
 </aside>
</main>
<dialog id="xdlg">
 <form method="dialog" id="xform">
  <h3>Connect Xtream account</h3>
  <label class="fld">Server URL<input id="xs" type="text" placeholder="http://example.com:8080" autocomplete="url"></label>
  <div class="row">
   <label class="fld">Username<input id="xu" type="text" autocomplete="username"></label>
   <label class="fld">Password<input id="xp" type="password" autocomplete="current-password"></label>
  </div>
  <div class="row">
   <label class="fld">Stream format<select id="xfmt"><option value="m3u8">HLS (.m3u8)</option><option value="ts">MPEG-TS (.ts)</option></select></label>
  </div>
  <label class="chk"><input type="checkbox" id="xshow"> Show password</label>
  <label class="chk"><input type="checkbox" id="xrem" checked> Remember on this device</label>
  <div id="xmsg"></div>
  <div class="acts"><button type="button" id="xout" title="Remove the saved login from this device">Forget login</button><button value="x">Close</button><button type="button" id="xtest">Test connection</button><button type="button" class="pri" id="xgo">Connect</button></div>
 </form>
</dialog>

<dialog id="hdlg">
 <h3>Continue on another device</h3>
 <p class="dim" style="margin:0 0 .6rem">Scan this with your phone or TV, or open the link there. That device must be signed in with your access code. It keeps your place and works for 15 minutes.</p>
 <div id="hqr" style="width:min(240px,66vw);margin:.4rem auto"></div>
 <label class="fld">Link<input id="hlink" readonly></label>
 <div id="hmsg" role="status" style="min-height:1.2rem;font-size:.85rem;color:var(--err)"></div>
 <div class="acts"><button type="button" class="pri" id="hcopy">Copy link</button><button type="button" id="hclose">Close</button></div>
</dialog>
<dialog id="kdlg"><h3>Keyboard shortcuts</h3><dl class="keys"><dt>↑ ↓</dt><dd>Previous or next channel</dd><dt>← → or J L</dt><dd>Back or forward 10 seconds</dd><dt>Space</dt><dd>Play or pause</dd><dt>End</dt><dd>Jump back to live</dd><dt>F</dt><dd>Fullscreen</dd><dt>P</dt><dd>Picture-in-picture</dd><dt>M</dt><dd>Mute</dd><dt>Esc</dt><dd>Back to the content list</dd><dt>T</dt><dd>Hide or show the channel list</dd><dt>0</dt><dd>Start a movie or episode over</dd><dt>Enter / OK</dt><dd>Open the channel list. Arrows then move around it. Back or Esc returns to the video</dd><dt>?</dt><dd>Show this list</dd></dl><div class="acts"><button class="pri" onclick="this.closest('dialog').close()">Close</button></div></dialog>

<script>
(function(){
const $=id=>document.getElementById(id);

/* video libraries are fetched only when a stream needs them (the page used to wait for both before showing anything) */
const LIBS={hls:'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.17/hls.min.js',mpegts:'https://cdn.jsdelivr.net/npm/mpegts.js@1.7.3/dist/mpegts.js'},libP={};let modeTok=0;
function ensureLib(k){
 if((k==='hls'&&window.Hls)||(k==='mpegts'&&window.mpegts))return Promise.resolve();
 return libP[k]||(libP[k]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=LIBS[k];s.onload=res;s.onerror=()=>{delete libP[k];rej(new Error('load '+k))};document.head.appendChild(s)}));
}
function warmLibs(){if(warmLibs.done)return;warmLibs.done=1;const f=()=>ensureLib('mpegts').catch(()=>{});window.requestIdleCallback?requestIdleCallback(f,{timeout:5000}):setTimeout(f,3000)}
const px=u=>window.IPTV_PROXY?location.origin+'/proxy?u='+encodeURIComponent(u):u; /* absolute URL: mpegts.js fetches inside a Worker, which cannot resolve relative URLs */
const v=$('v'),st=$('status'),list=$('list');
let lastErr='',acct=null,m3u=[],stack=[],mode='',curTab='live',gridMode=false,loadId=0,sess=null,channels=[],view=[],cur=-1,hls=null,mp=null,cush=0,TX=new Set(),limit=300,favs=new Set();
try{favs=new Set(JSON.parse(localStorage.getItem('iptv_favs')||'[]'))}catch(e){}

function status(msg,kind){st.style.display=msg?'block':'none';st.textContent=msg||'';st.className=(/…$/.test(msg||'')?'busy':'')+(kind==='err'?' err'+(cur>-1?' rt':''):'');st.style.color=kind==='err'?'var(--err)':''}
st.onclick=()=>{if(st.classList.contains('rt')&&cur>-1)playIndex(cur)};
function saveFavs(){try{localStorage.setItem('iptv_favs',JSON.stringify([...favs]))}catch(e){}}

/* ---------- Recently watched + resume (kept in this browser, so every device has its own) ---------- */
const HK='iptv_hist_v1';
const hkey=()=>acct?decodeURIComponent(acct.eu)+'@'+acct.base:'m3u';
function hload(){try{return JSON.parse(localStorage.getItem(HK)||'{}')||{}}catch(e){return{}}}
const hlist=()=>hload()[hkey()]||[];
function hwrite(l){const all=hload();all[hkey()]=l;try{localStorage.setItem(HK,JSON.stringify(all))}catch(e){}}
function hclear(){const all=hload();delete all[hkey()];try{localStorage.setItem(HK,JSON.stringify(all))}catch(e){}}
const histGet=url=>hlist().find(x=>x.url===url)||null;
function histSave(c,t,d,done){
 const prev=histGet(c.url);
 const sec=c.sec||(c.kind==='episode'?'series':c.kind==='vod'?'movies':'live');
 let liveN=0;
 const l=hlist().filter(x=>x.url!==c.url);
 l.unshift({name:c.name,logo:c.logo||'',group:c.group||'',kind:c.kind,sec,url:c.url,series:c.series||'',t:Math.floor(t||0),d:Math.floor(d||(prev&&prev.d)||0),done:!!done,ts:Date.now()});
 hwrite(l.filter(x=>x.kind!=='live'||++liveN<=20).slice(0,60));
}
function fmtT(s){s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')}
function histFor(tab){
 return hlist().filter(x=>tab==='sports'?(x.sec==='live'&&isSport(x)):x.sec===tab).map(x=>({
  name:x.series?x.series+' · '+x.name:x.name,logo:x.logo,group:x.group,kind:x.kind,sec:x.sec,url:x.url,series:x.series,pos:x.t,dur:x.d,done:x.done}));
}
const rtxt=c=>c.dur?(c.done?' · Watched':(c.pos>=15?' · Resume at '+fmtT(c.pos)+' of '+fmtT(c.dur):'')):'';

/* ---------- M3U parsing ---------- */
function parseM3U(text){
 const out=[],lines=text.split(/\r?\n/);let meta=null;
 for(let raw of lines){
  const l=raw.trim();if(!l)continue;
  if(l.startsWith('#EXTINF')){
   meta={};
   l.replace(/([\w-]+)="([^"]*)"/g,(m,k,val)=>{meta[k.toLowerCase()]=val;return m});
   const i=l.lastIndexOf(',');
   meta.name=(i>-1?l.slice(i+1).trim():'')||meta['tvg-name']||'Channel';
  }else if(l[0]!=='#'){
   const m=meta||{name:l.split('/').pop()};
   out.push({name:m.name,url:l,logo:m['tvg-logo']||'',group:m['group-title']||'Other'});
   meta=null;
  }
 }
 return out;
}

/* ---------- Loading ---------- */
function setChannels(arr,tab){
 channels=arr;cur=-1;limit=300;curTab=tab||curTab;
 gridMode=mode!=='recent'&&arr.length>0&&(arr[0].kind==='series'||(curTab==='movies'&&arr[0].kind==='vod'));
 if(!arr.length)$('empty').textContent='Nothing here yet in this section.';
 const gs=[...new Set(arr.map(c=>c.group))].sort();
 $('grp').innerHTML='<option value="">All groups</option><option value="__fav">★ Favorites</option>'+gs.map(g=>'<option>'+esc(g)+'</option>').join('');
 chips();$('whead').textContent='Pick a channel';$('wtext').textContent=arr.length+' channels ready. Choose one from the list.';$('wb').hidden=true;setView(document.body.classList.contains('watch'));
 render();renderCW();status('');warmLibs();setTimeout(()=>{if(!/^Resumed/.test(st.textContent))status('')},2500);
}
function renderCW(){const b=$('cw'),l=hlist().slice(0,8);b.hidden=!l.length||mode!=='';if(b.hidden)return;
b.innerHTML='<h3>Continue watching</h3><div class="cwr">'+l.map((x,i)=>'<button data-h="'+i+'"><span class="lg" data-ini="'+esc((x.name.match(/[A-Za-z0-9]/)||['•'])[0].toUpperCase())+'"></span><span class="n">'+esc(x.series?x.series+' · '+x.name:x.name)+'<small>'+(x.kind==='live'?'Live channel':x.done?'Watched':x.d&&x.t>=15?'Resume at '+fmtT(x.t):'Movie or episode')+'</small>'+(x.d&&x.t>0&&!x.done?'<i class="pg"><b style="width:'+Math.min(100,Math.round(100*x.t/x.d))+'%"></b></i>':'')+'</span></button>').join('')+'</div>'}
$('cw').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const x=hlist()[+b.dataset.h];if(!x)return;playUrl(x.url,(x.series?x.series+' · ':'')+x.name,x.kind!=='live',{name:x.name,kind:x.kind,series:x.series,url:x.url,group:x.group,logo:x.logo})};
$('kb').onclick=()=>$('kdlg').showModal();
function setView(w){
 const b=document.body,was=b.classList.contains('watch');
 b.classList.toggle('watch',w);b.classList.toggle('browse',!w);
 $('welcome').hidden=w||!!(acct||m3u.length);
 (w?$('vwrap'):document.body).appendChild($('status'));
 if(w&&!was)history.pushState({w:1},'');
}
function stopWatch(){
 savePos(true);modeTok++;clearInterval(cush);cush=0;teardown();sess=null;cur=-1;userPaused=false;
 list.querySelectorAll('li.on').forEach(l=>l.classList.remove('on'));list.querySelectorAll('.eq').forEach(e=>e.remove());
 $('title').textContent='Nothing playing';$('sub').textContent='Choose a channel to start';$('nlogo').innerHTML='';$('nlogo').dataset.ini='▶';$('live').hidden=true;
 document.title='MMN';status('');setView(false);renderCW();
}
addEventListener('popstate',()=>{if(document.body.classList.contains('watch'))stopWatch()});
$('vback').onclick=()=>{history.state&&history.state.w?history.back():stopWatch()};

try{if(localStorage.getItem('mmn_thr')==='1')document.body.classList.add('theatre')}catch(e){}
const setThr=on=>{document.body.classList.toggle('theatre',on);try{localStorage.setItem('mmn_thr',on?'1':'0')}catch(e){}};
$('thr').onclick=()=>setThr(!document.body.classList.contains('theatre'));
document.addEventListener('click',e=>document.querySelectorAll('details.mm[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('.menu button'))d.open=false}));
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('details.mm[open]').forEach(d=>d.open=false)});

$('xt').addEventListener('click',()=>{$('xshow').checked=false;$('xp').type='password'});
$('xshow').onchange=()=>{$('xp').type=$('xshow').checked?'text':'password'};
$('xtest').onclick=async()=>{
 let s=$('xs').value.trim(),u=$('xu').value.trim(),p=$('xp').value.trim();
 if(!s||!u||!p){xm('Enter the server URL, username and password.',1);return}
 if(!/^https?:\/\//i.test(s))s='http://'+s;
 s=s.replace(/\/(player_api|get|c|portal|panel_api)\.php.*$/i,'').replace(/\/c\/?$/,'').replace(/\/+$/,'');
 $('xtest').disabled=true;xm('Testing…');
 try{
  const info=await getJson(s+'/player_api.php?username='+encodeURIComponent(u)+'&password='+encodeURIComponent(p)),ui=info&&info.user_info;
  if(!ui||String(ui.auth)!=='1')throw new Error('Login failed. Check the username and password.');
  const exp=ui.exp_date?new Date(ui.exp_date*1000).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):'no end date';
  xm('This login works. Account '+(ui.status||'active')+', ends '+exp+', '+(ui.active_cons||0)+' of '+(ui.max_connections||'?')+' connections in use.');$('xmsg').style.color='var(--ok)';
 }catch(e){xm(e instanceof TypeError?'Could not reach the server. Check the address and that the provider is online.':e.message,1)}
 finally{$('xtest').disabled=false}
};

let dip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;$('inst').hidden=false});
$('inst').onclick=async()=>{if(!dip)return;dip.prompt();try{await dip.userChoice}catch(x){}dip=null;$('inst').hidden=true};
addEventListener('appinstalled',()=>{$('inst').hidden=true});
/* remote-friendly navigation: inside the channel panel the arrows move focus; Enter on the video opens the panel; Back or Esc returns to the video */
function spNext(from,dir){
 const els=[...document.querySelectorAll('.panel button:not(.fav):not([hidden]),.panel input,.panel select,.panel li[tabindex]')].filter(e=>e!==from&&e.offsetParent);
 const r=from.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,h=dir==='L'||dir==='R';let best=null,bs=1e9;
 for(const e of els){const b=e.getBoundingClientRect(),dx=b.left+b.width/2-cx,dy=b.top+b.height/2-cy;
  if(h){if(Math.abs(dy)>Math.max(r.height,b.height)*.6||(dir==='L'?dx>-4:dx<4))continue}else if(dir==='U'?dy>-4:dy<4)continue;
  const s=h?Math.abs(dx)+2*Math.abs(dy):Math.abs(dy)+2*Math.abs(dx);if(s<bs){bs=s;best=e}}
 return best}
document.addEventListener('keydown',e=>{
 const a=document.activeElement;if(!a||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
 const k=e.key,dir={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[k];
 if((k==='Escape'||k==='GoBack'||k==='BrowserBack'||k==='XF86Back')&&document.body.classList.contains('watch')&&!document.fullscreenElement&&!document.querySelector('details.mm[open]')){e.preventDefault();$('vback').click();return}
 if(a.closest&&a.closest('.panel')){
  if(k==='Escape'||k==='GoBack'||k==='BrowserBack'||k==='XF86Back'){e.preventDefault();e.stopImmediatePropagation();v.focus();return}
  if(!dir||(a.tagName==='INPUT'&&(dir==='L'||dir==='R'))||(a.tagName==='SELECT'&&(dir==='U'||dir==='D')))return;
  const n=spNext(a.closest('li[tabindex]')||a,dir);e.preventDefault();e.stopImmediatePropagation();
  if(n)n.focus();else if(dir==='L')v.focus();
  return}
 if(k==='Enter'&&(a===document.body||a===v||a===$('vwrap'))){e.preventDefault();e.stopImmediatePropagation();setThr(false);(list.querySelector('li.on')||list.querySelector('li[tabindex]')||$('q')).focus()}
},true);

function skel(){$('empty').style.display='none';list.className='';list.innerHTML=Array(9).fill('<li class="sk" aria-hidden="true"><span class="lg"></span><span class="n"><b></b><small></small></span><span></span></li>').join('')}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function loadText(t){
 const ch=parseM3U(t);
 if(!ch.length){status('No channels found in that playlist.','err');return}
 acct=null;
 m3u=ch.map(c=>{const sec=classify(c);return{...c,sec,kind:sec==='live'?'live':'vod'}});
 showSection(m3u.some(c=>c.sec==='live')?'live':m3u[0].sec);
}
async function loadUrl(u){
 u=u.trim();if(!u)return;
 status('Loading…');
 try{
  const r=await fetch(px(u));
  if(!r.ok)throw new Error('HTTP '+r.status);
  const ct=r.headers.get('content-type')||'';
  if(/video|mp2t|mp4|octet/i.test(ct)&&!/mpegurl/i.test(ct))throw new Error('stream');
  const t=await r.text();
  if(t.includes('#EXTINF')&&!t.includes('#EXT-X-TARGETDURATION')&&!t.includes('#EXT-X-STREAM-INF'))return loadText(t);
 }catch(e){/* CORS or a raw stream: try playing it directly */}
 playUrl(u,u.split('/').pop()||'Stream');
}

/* ---------- Channel list ---------- */

/* ---------- search that forgives spelling mistakes ---------- */
function fzFold(s){
 s=String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 s=s.replace(/ph/g,'f').replace(/ck/g,'k').replace(/q/g,'k').replace(/x/g,'ks').replace(/w/g,'v').replace(/kh/g,'k').replace(/gh/g,'g').replace(/bh/g,'b').replace(/dh/g,'d')
  .replace(/sh/g,'s').replace(/ch/g,'c').replace(/th/g,'t').replace(/ee|ii|ea/g,'i').replace(/oo|uu|ou/g,'u').replace(/aa/g,'a');
 return s.replace(/([a-z])\1+/g,'$1');
}
function fzPrep(name){const lc=String(name).toLowerCase(),toks=fzFold(name).split(' ').filter(Boolean),comp=toks.join(''),sk=comp.replace(/[aeiou]/g,'');return{lc,toks,comp,sk:sk.length>=3?sk:''}}
function lev(a,b,max){
 const n=a.length,m=b.length;if(Math.abs(n-m)>max)return max+1;
 let prev=new Array(m+1),cur=new Array(m+1);for(let j=0;j<=m;j++)prev[j]=j;
 for(let i=1;i<=n;i++){cur[0]=i;let rowMin=cur[0];for(let j=1;j<=m;j++){const c=a.charCodeAt(i-1)===b.charCodeAt(j-1)?0:1;cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+c);if(cur[j]<rowMin)rowMin=cur[j]}if(rowMin>max)return max+1;const t=prev;prev=cur;cur=t}
 return prev[m];
}
function fzTok(t,n){
 if(n.startsWith(t))return 60;
 if(t.length>=3&&n.includes(t))return 50;
 const allow=t.length>=8?2:t.length>=4?1:0;if(!allow||n.length<3||n.charCodeAt(0)!==t.charCodeAt(0))return 0;   /* a typo rarely changes the first letter; this skips most words cheaply */
 const d=Math.min(lev(t,n,allow),lev(t,n.slice(0,t.length+1),allow));
 return d<=allow?55-d*5:0;
}
function fzQuery(q){const lc=q.toLowerCase().trim(),toks=fzFold(q).split(' ').filter(Boolean),comp=toks.join(''),sk=comp.replace(/[aeiou]/g,'');return{lc,toks,comp,sk:sk.length>=3?sk:'',fuzzy:lc.length>=3}}
function fzScore(c,q){
 const f=c._f||(c._f=fzPrep(c.name));
 if(f.lc.includes(q.lc))return(f.lc.startsWith(q.lc)||f.lc.includes(' '+q.lc))?100:92;
 if(!q.fuzzy)return 0;
 if(q.comp.length>=3&&f.comp.includes(q.comp))return 80;
 if(q.toks.length){let tot=0,ok=true;for(const t of q.toks){let best=0;for(const n of f.toks){const s=fzTok(t,n);if(s>best){best=s;if(best>=60)break}}if(!best){ok=false;break}tot+=best}if(ok)return Math.round(tot/q.toks.length)}
 if(q.sk.length>=3&&f.sk.includes(q.sk))return 35;
 return 0;
}
function render(){
 const qraw=$('q').value.trim(),g=$('grp').value;let fzNote='';
 const gs=mode==='gsearch',inG=c=>gs||!g||(g==='__fav'?favs.has(c.url):c.group===g);
 if(qraw){const qi=fzQuery(qraw),sc=[];for(let i=0;i<channels.length;i++){const c=channels[i];if(!inG(c))continue;const s=fzScore(c,qi);if(s>0)sc.push({c,i,s})}
  sc.sort((a,b)=>b.s-a.s||a.i-b.i);view=sc;if(gs){const cn={live:0,movies:0,series:0};sc.forEach(x=>cn[secOf(x.c)]++);chipsG(cn,sc.length);if(gsec)view=sc.filter(x=>secOf(x.c)===gsec)}if(sc.length&&sc[0].s<80)fzNote=' (closest matches)'}
 else view=gs?[]:channels.map((c,i)=>({c,i})).filter(x=>inG(x.c));
 $('empty').style.display=channels.length?'none':'block';
 {const u=gridMode||curTab==='movies'||curTab==='series'?' titles':' channels',N=n=>n.toLocaleString();$('count').textContent=channels.length?(view.length===channels.length&&!fzNote?N(channels.length)+u:N(view.length)+' of '+N(channels.length)+fzNote):'';
 $('ctitle').textContent=mode==='recent'?'Recently watched':mode==='episodes'?'Episodes':(typeof TN!=='undefined'&&TN[curTab]||'Channels')+(g==='__fav'?' · Favorites':g?' · '+g:'');if(gs){$('count').textContent=N(view.length)+' results';$('ctitle').textContent='Results for “'+qraw+'”';$('empty').style.display=view.length?'none':'block';$('empty').textContent='No matches in any section.'}}
 let html=view.slice(0,limit).map(({c,i})=>{
  const f=favs.has(c.url),ini=mark(c.name,c.group).ini;
  const img=c.logo?'<img loading="lazy" referrerpolicy="no-referrer" alt="" src="'+esc(c.logo)+'" onload="this.classList.add(\'ok\')" onerror="this.remove()">':'';
  const fav='<button class="fav'+(f?' is':'')+'" data-f="'+i+'" aria-label="Favorite" aria-pressed="'+f+'">'+(f?'★':'☆')+'</button>';
  if(gridMode)return '<li class="card'+(i===cur?' on':'')+'" tabindex="0" data-i="'+i+'"><span class="poster" style="--h:'+mark(c.name,c.group).h+'" data-ini="'+ini+'">'+img+fav+'</span><span class="n">'+esc(c.name)+'</span></li>';
  return '<li tabindex="0" data-i="'+i+'"'+(i===cur?' class="on"':'')+'><span class="lg" style="--h:'+mark(c.name,c.group).h+'" data-ini="'+mark(c.name,c.group).ini+'">'+img+'</span><span class="n">'+esc(c.name)+'<small'+(gs?' class="path"':'')+'>'+(gs?SL[secOf(c)]+' › ':'')+esc(c.group)+esc(rtxt(c))+'</small></span><span class="act">'+(i===cur?'<i class="eq"><b></b><b></b><b></b></i>':'')+fav+'</span></li>'}).join('');
 list.className=gridMode?'grid':'';
 if(view.length>limit)html+='<li id="more" tabindex="0">Show more ('+(view.length-limit)+' left)</li>';
 list.innerHTML=html;
}
list.addEventListener('click',e=>{
 const f=e.target.closest('[data-f]');
 if(f){const c=channels[+f.dataset.f];favs.has(c.url)?favs.delete(c.url):favs.add(c.url);saveFavs();render();return}
 if(e.target.closest('#more')){limit+=300;render();return}
 const li=e.target.closest('li[data-i]');if(li)playIndex(+li.dataset.i);
});
list.addEventListener('keydown',e=>{if(e.key==='Enter'){const li=e.target.closest('li[data-i]');if(li)playIndex(+li.dataset.i)}});
let gsaved=null,gsec='',gbusy=0,scope='all';try{scope=localStorage.getItem('mmn_scope')==='here'?'here':'all'}catch(e){}
const SL={live:'Live TV',movies:'Movies',series:'Series'};
const secOf=c=>c.sec||(c.kind==='live'?'live':c.kind==='series'?'series':'movies');
function mark(name,group){const w=String(name).replace(/^[A-Z]{2,3}\s*[:|\-]\s*/,'').replace(/\b(U?HD|FHD|SD|4K|HEVC)\b/gi,'').match(/[\p{L}\p{N}]+/gu)||['•'];
 const num=w.find(x=>/^\d{1,3}$/.test(x));let h=0;for(const ch of String(group||name))h=(h*31+ch.codePointAt(0))%360;
 return {ini:(w[0][0]+(num&&num!==w[0]?num:w[1]?w[1][0]:'')).toUpperCase(),h}}
function scopeUI(){[...$('scope').children].forEach(b=>b.classList.toggle('on',b.dataset.s===scope));$('q').placeholder=scope==='all'&&!$('scope').hidden?'Search all':'Search section'}
function chipsG(cn,total){const mk=(k,l,n)=>'<button class="chip'+(gsec===k?' on':'')+'" data-s="'+k+'"><span>'+l+'</span><em>'+n.toLocaleString()+'</em></button>';
 $('chips').dataset.gs='1';$('chips').innerHTML=mk('','All results',total)+mk('live','Live TV',cn.live)+mk('movies','Movies',cn.movies)+mk('series','Series',cn.series)}
function leaveGlobal(){const s=gsaved;gsaved=null;gsec='';if(mode!=='gsearch')return;mode='';
 if(s){setChannels(s.list,s.tab);[...$('tabs').children].forEach(b=>b.classList.toggle('on',b.dataset.t===s.tab))}}
async function globalSearch(my){
 if(mode!=='gsearch'){
  let all;
  if(acct){
   const need=['live','movies','series'].filter(k=>!acct.cache[k]);
   if(need.length)status('Searching all sections…');
   const r=await Promise.allSettled(need.map(fetchSection)),bad=r.some(x=>x.status==='rejected');
   if(my!==gbusy)return;
   if(need.length)status(bad?'Some sections could not be loaded, so results may be incomplete.':'',bad?'err':'');
   all=['live','movies','series'].flatMap(k=>acct.cache[k]||[]);
  }else all=m3u;
  if(my!==gbusy||$('q').value.trim().length<2)return;
  gsaved={list:channels,tab:curTab};
  [...$('tabs').children].forEach(b=>b.classList.remove('on'));
  channels=all;cur=-1;gridMode=false;curTab='all';mode='gsearch';gsec='';
 }
 limit=300;render();
}
async function onSearch(){
 const my=++gbusy,q=$('q').value.trim();
 if(scope==='all'&&!$('scope').hidden&&q.length>=2&&(mode===''||mode==='gsearch')){await globalSearch(my);return}
 if(mode==='gsearch'){leaveGlobal();return}
 limit=300;render();
}
$('scope').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;scope=b.dataset.s;try{localStorage.setItem('mmn_scope',scope)}catch(x){}scopeUI();onSearch()};
let t;$('q').oninput=()=>{clearTimeout(t);t=setTimeout(onSearch,220)};
scopeUI();
$('grp').onchange=()=>{limit=300;render();syncChips()};
function chips(){$('chips').removeAttribute('data-gs');
 if(mode==='recent'){$('chips').innerHTML='<button class="chip" data-g="__clear">🗑 Clear history</button>';return}
 const ct={};channels.forEach(c=>ct[c.group]=(ct[c.group]||0)+1);
 const top=mode==='episodes'?Object.keys(ct).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})):Object.keys(ct).sort((a,b)=>ct[b]-ct[a]).slice(0,400);
 const mk=(v,l,n)=>'<button class="chip" data-g="'+esc(v)+'" title="'+esc(l)+'"><span>'+esc(l)+'</span>'+(n!=null?'<em>'+n.toLocaleString()+'</em>':'')+'</button>';
 $('chips').innerHTML=mk('','All',channels.length)+mk('__fav','★ Favorites')+(mode===''?mk('__recent','🕘 Recent'):'')+top.map(g=>mk(g,g,ct[g])).join('');
 syncChips();
}
function syncChips(){[...$('chips').children].forEach(b=>b.classList.toggle('on',b.dataset.g===$('grp').value))}
$('chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;
 if(mode==='gsearch'){gsec=b.dataset.s||'';limit=300;render();return}
 if(b.dataset.g==='__recent'){showRecent();return}
 if(b.dataset.g==='__clear'){if(confirm('Clear recently watched on this device?')){hclear();$('back').click()}return}
$('grp').value=b.dataset.g;limit=300;render();syncChips()};
$('welcome').onclick=e=>{const b=e.target.closest('[data-do]');if(b)$(b.dataset.do).click()};

/* ---------- Playback ---------- */
function teardown(){
 if(hls){hls.destroy();hls=null}
 if(mp){try{mp.destroy()}catch(e){}mp=null}
 v.onerror=null;v.removeAttribute('src');v.load();
}
function guess(u){
 const p=u.split('?')[0].toLowerCase();
 if(/\/live\/[^/]+\/[^/]+\/\d+\.(m3u8|ts)$/.test(p))return /\.m3u8$/.test(p)?['tsalt','hls','native']:['ts','hlsalt'];
 if(/\.m3u8?$/.test(p)||/m3u8/.test(u.toLowerCase()))return['hls','native','ts'];
 if(/\.flv$/.test(p))return['flv','direct'];
 if(/\.(mp4|m4v|webm|ogv|ogg|mov|mkv|avi|wmv|mpg|mp3|aac|m4a)$/.test(p))return['direct'];
 if(/\.(ts|mts|m2ts)$/.test(p))return['ts','direct'];
 return['ts','hls','direct']; /* extension-less URLs (Xtream style) are usually MPEG-TS or HLS */
}
function playIndex(i){
 const c=channels[i];
 if(c.kind==='series'){openSeries(c);return}
 cur=i;
 list.querySelectorAll('li.on').forEach(l=>l.classList.remove('on'));
 list.querySelectorAll('.eq').forEach(e=>e.remove());
 const el=list.querySelector('li[data-i="'+i+'"]');
 if(el){el.classList.add('on');const a=el.querySelector('.act');if(a)a.insertAdjacentHTML('afterbegin','<i class="eq"><b></b><b></b><b></b></i>')}
 playUrl(c.url,c.name,c.kind==='vod'||c.kind==='episode',c);
 $('sub').textContent=mode==='episodes'?c.group:SL[secOf(c)]+' › '+c.group;
 const n=$('nlogo');n.dataset.ini=mark(c.name,c.group).ini;n.style.setProperty('--h',mark(c.name,c.group).h);
 n.innerHTML=c.logo?'<img referrerpolicy="no-referrer" alt="" src="'+esc(c.logo)+'" onload="this.classList.add(\'ok\')" onerror="this.remove()">':'';
}
function playUrl(url,name,vod,meta){
 savePos(true);
 $('title').textContent=name;$('sub').textContent='Direct stream';$('nlogo').innerHTML='';$('nlogo').dataset.ini='▶';$('live').hidden=true;setView(true);document.title=name+' · MMN';
 const modes=guess(url);if(TX.has(url)&&!modes.includes('tstx'))modes.unshift('tstx');
 lastErr='';clearInterval(cush);cush=0;v.classList.remove('islive');audReset();sess={orig:url,modes,k:0,started:false,fails:0,lastTs:Date.now(),lastT:-1,vod:!!vod,meta:meta||null,resumeAt:0,resumed:false,logged:false,guard:0};
 if(meta&&vod){const h=histGet(url);if(h&&!h.done&&h.t>=15&&h.d-h.t>=30)sess.resumeAt=h.t;if(meta.pos>=5)sess.resumeAt=meta.pos}
 tryMode(url,modes,0);
}
async function diagnose(orig){
 try{
  const r=await fetch('/diag?u='+encodeURIComponent(orig));
  const t=await r.text();
  if(r.status===401)return 'Your access has ended or was removed. Reload the page and enter a valid access code.';
  if(r.status===429)return t.includes('another device')?'This access code is already being used on another device. Stop it there first, or ask the owner for your own code.':'Too many requests. Wait a moment and try again.';
  if(!r.ok)return 'Our server could not reach the provider: '+t.replace(/^Proxy error:\s*/,'').slice(0,160)+'. The provider may be offline, or may block this server.';
  const d=JSON.parse(t),tech=' [HTTP '+d.status+' · '+(d.type||'no type')+' · '+d.kind+' · '+d.host+']';
  if(d.status===401||d.status===403)return 'The provider refused the connection. Common causes: expired account, another device already using its only connection, or the provider blocking data-center servers like this host.'+tech;
  if(d.status===404)return 'The provider says this channel was not found. Try another channel or the other stream format.'+tech;
  if(d.status>=400)return 'The provider answered with an error. The channel may be offline or the account blocked.'+tech+(d.snippet?' '+d.snippet.replace(/\s+/g,' ').slice(0,100):'');
  if(d.kind==='HTML/XML page')return 'The provider sent a web page instead of video, which usually means a login problem, a connection limit, or an IP block.'+tech+' '+d.snippet.replace(/\s+/g,' ').slice(0,100);
  if(d.kind==='empty')return 'The provider accepted the connection but sent no video. The channel may be offline.'+tech;
  return 'The provider is sending valid data, but the browser could not play it'+(lastErr?' ('+lastErr+')':'')+'. It most likely uses a video or audio format browsers cannot decode (such as H.265/HEVC or AC3).'+tech;
 }catch(e){return 'Could not check the stream: '+e.message}
}
 function aheadOf(){const t=v.currentTime;try{const b=v.buffered;for(let i=0;i<b.length;i++)if(b.start(i)<=t+0.15&&b.end(i)>=t)return b.end(i)-t}catch(e){}return 0}
function cushion(tgt){ /* live TS: wait until a few seconds are buffered so short hiccups are not visible */
if(cush||!mp||!sess||sess.vod)return;
const t0=Date.now();v.pause();status('Buffering…');
cush=setInterval(()=>{
 if(aheadOf()>=tgt||Date.now()-t0>10000||!mp||!sess){clearInterval(cush);cush=0;if(sess)sess.lastTs=Date.now();v.play().catch(()=>{})}},250)}
/* some providers restart the stream with a tiny hole in the timeline; the browser then sits at the hole. Jump over it. */
let gapStuck=0,gapLastT=-1;
setInterval(()=>{
if(!mp||!sess||sess.vod||v.paused||v.seeking||cush){gapStuck=0;return}
const t=v.currentTime;
if(Math.abs(t-gapLastT)<0.01)gapStuck+=250;else{gapStuck=0;gapLastT=t}
if(gapStuck>=600){try{const b=v.buffered;for(let i=0;i<b.length;i++)if(b.start(i)>t&&b.start(i)-t<5){dlog('skipped a '+(b.start(i)-t).toFixed(2)+'s gap');v.currentTime=b.start(i)+0.05;gapStuck=0;break}}catch(e){}}
},250);

/* ---------- live TV: pause, replay and "back to live" ---------- */
const MEM=navigator.deviceMemory||4;                                   /* GB of memory (Chrome reports it; others get 4) */
const TS_BACK=MEM>=8?180:MEM>=4?120:75;                                /* seconds of video kept behind the live picture */
const TS_BUDGET=(MEM>=8?260:MEM>=4?150:80)*1048576;                    /* bytes the live buffer may use */
const LIVE_NEAR=15;                                                    /* within this many seconds of the newest video counts as "live" */
let tsRate=0,userPaused=false,scrubbing=false,toastT=0;
const isLiveNow=()=>!!(sess&&!sess.vod&&sess.started&&(mp||hls));
function bufInfo(){const b=v.buffered;if(!b||!b.length)return null;return{start:b.start(0),end:b.end(b.length-1),t:v.currentTime}}
function behind(){const i=bufInfo();return i?Math.max(0,i.end-i.t):0}
function pauseLimit(){if(window.__TS_PAUSE_LIMIT)return window.__TS_PAUSE_LIMIT;return Math.max(20,Math.min(600,Math.round(TS_BUDGET/Math.max(tsRate,150000)-TS_BACK)))}
function gtoast(t,ms){const e=$('gtoast');e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{e.hidden=true},ms||1400)}
function fmtS(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function seekBy(d){
 if(!sess||!sess.started)return;const i=bufInfo();if(!i)return;
 if(isLiveNow()){
  if(d>0&&i.t+d>=i.end-4){goLive();return}
  const tg=i.t+d;if(tg<i.start){v.currentTime=i.start+.2;gtoast('Only '+fmtS(i.t-i.start)+' of replay available');return}
  v.currentTime=Math.max(i.start+.2,tg);gtoast((d<0?'↺ ':'')+Math.abs(d)+'s'+(d>0?' ↻':''));
 }else{const dur=isFinite(v.duration)?v.duration:i.end;v.currentTime=Math.max(0,Math.min(dur-1,i.t+d));gtoast((d<0?'↺ ':'')+Math.abs(d)+'s'+(d>0?' ↻':''))}
 if(v.paused&&!cush)v.play().catch(()=>{});
}
function goLive(){const i=bufInfo();if(!i)return;v.currentTime=Math.max(i.start,i.end-8);if(v.paused)v.play().catch(()=>{});gtoast('Back to live')}
$('rw').onclick=()=>seekBy(-10);$('rw30').onclick=()=>seekBy(-30);$('ff').onclick=()=>seekBy(10);$('golive').onclick=goLive;$('live').onclick=()=>{if($('live').classList.contains('late'))goLive()};
v.addEventListener('pause',()=>{userPaused=!cush&&!v.ended&&!!sess&&sess.started;$('vwrap').classList.add('paused')});
v.addEventListener('play',()=>{userPaused=false;$('vwrap').classList.remove('paused');if(sess)sess.lastTs=Date.now()});   /* a long pause must not look like a stalled stream */
const tsr=$('tsr');
tsr.addEventListener('pointerdown',()=>{scrubbing=true});addEventListener('pointerup',()=>{scrubbing=false});
tsr.addEventListener('input',()=>{const i=bufInfo();if(!i)return;v.currentTime=i.start+(i.end-i.start)*(+tsr.value)/1000});
setInterval(()=>{
 const live=isLiveNow(),playing=!!(sess&&sess.started);
 document.body.classList.toggle('pl',playing);document.body.classList.toggle('lv',live);
 const i=live?bufInfo():null,bh=i?i.end-i.t:0;
 const bar=$('tsbar'),span=i?i.end-i.start:0;
 bar.hidden=!(live&&span>12);
 if(!bar.hidden){if(!scrubbing)tsr.value=Math.round(1000*(i.t-i.start)/span);$('tsl').textContent=bh>LIVE_NEAR?'-'+fmtS(bh):'LIVE'}
 const lv=$('live');
 if(live){lv.hidden=false;const late=bh>LIVE_NEAR;lv.classList.toggle('late',late);lv.textContent=late?'⏸ Behind live '+fmtS(bh)+' · tap to go live':'● Live';$('golive').classList.toggle('on',!late)}
 if(live&&v.paused&&userPaused&&!cush&&bh>pauseLimit()){v.play().catch(()=>{});gtoast('Live pause limit reached. Playing again.',2600)}
},500);

/* ---------- continue on another device ---------- */
const HT=(location.pathname.match(/^\/h\/([A-Za-z0-9_-]{6,40})$/)||[])[1]||'';
let handDone=false;
function ensureQr(){return window.qrSvg?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src='/qr.js';s.onload=res;s.onerror=()=>rej(new Error('qr'));document.head.appendChild(s)})}
function handoffBody(){
 if(!sess||!sess.orig)return null;
 const m=/\/(live|movie|series)\/[^/]+\/[^/]+\/([^/.?]+)\.([A-Za-z0-9]+)(?:\?.*)?$/.exec(sess.orig);if(!m)return null;
 const meta=sess.meta||{};
 return{kind:m[1]==='live'?'live':m[1]==='movie'?'movie':'episode',id:m[2],ext:m[3].toLowerCase(),name:meta.name||'',series:meta.series||'',pos:sess.vod?Math.floor(v.currentTime):0};
}
$('hand').onclick=async()=>{
 const body=handoffBody();
 if(!body||!window.IPTV_PROXY){gtoast('Continue on another device works with Xtream logins',2600);return}
 $('hmsg').textContent='';$('hqr').textContent='';$('hlink').value='';
 try{$('hdlg').showModal()}catch(e){}
 try{
  const r=await fetch('/me/api/handoff',{method:'POST',headers:{'Content-Type':'application/json','X-Me':'1'},body:JSON.stringify(body)});const j=await r.json();
  if(r.status===401){location.href='/gate?next=/app';return}
  if(!r.ok)throw new Error(j.error||'Could not make the link');
  const url=location.origin+j.path;$('hlink').value=url;await ensureQr();$('hqr').innerHTML=window.qrSvg(url,{label:'QR code to continue on another device'});
 }catch(e){$('hmsg').textContent=e.message||'Could not make the link'}
};
$('hclose').onclick=()=>$('hdlg').close();
$('hcopy').onclick=async()=>{const t=$('hlink').value;if(!t)return;try{await navigator.clipboard.writeText(t);$('hmsg').style.color='var(--ok)';$('hmsg').textContent='Link copied'}catch(e){$('hlink').select();$('hmsg').textContent='Press Ctrl+C to copy'}};
async function runHandoff(){
 if(!HT||handDone||!acct)return;handDone=true;
 try{
  const r=await fetch('/me/api/handoff/'+HT,{headers:{'X-Me':'1'},cache:'no-store'}),j=await r.json();
  if(!r.ok){status(j.error||'This link no longer works.');setTimeout(()=>status(''),7000);history.replaceState(null,'','/app');return}
  const seg=j.kind==='live'?'live':j.kind==='movie'?'movie':'series';
  const url=acct.base+'/'+seg+'/'+acct.eu+'/'+acct.ep+'/'+j.id+'.'+j.ext;
  const meta={name:j.name||('Title '+j.id),kind:j.kind==='live'?'live':j.kind==='movie'?'vod':'episode',series:j.series||'',url,group:'',pos:j.pos||0};
  history.replaceState(null,'','/app');
  playUrl(url,(j.series?j.series+' · ':'')+meta.name,j.kind!=='live',meta);
 }catch(e){status('Could not open the link.');setTimeout(()=>status(''),5000)}
}
if(HT){let s=null;try{s=JSON.parse(localStorage.getItem('iptv_xt')||'null')}catch(e){}
 if(!s||!s.s){status('To continue, sign in to your IPTV account on this device.');try{$('xdlg').showModal()}catch(e){}}}

/* ---------- touch gestures (phones and tablets) ---------- */
(function(){
 if(!(matchMedia('(pointer:coarse)').matches||'ontouchstart' in window))return;
 const w=$('vwrap');let st=null,last={t:0,x:0,y:0},hold=0,rate0=1;
 const inFs=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||!!window.__GEST_FS;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 w.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!sess||!sess.started||e.target.closest('#tsbar,#live,.ctl'))return;
  const r=w.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(y>r.height-64||y<40){st=null;return}                                        /* leave the browser's own control bar alone */
  st={id:e.pointerId,x0:e.clientX,y0:e.clientY,t0:Date.now(),W:r.width,H:r.height,x,mode:'',dx:0,dy:0,vol0:v.volume};
  clearTimeout(hold);if(sess.vod)hold=setTimeout(()=>{if(st&&!st.mode){rate0=v.playbackRate;v.playbackRate=2;st.mode='speed';gtoast('2× speed',900)}},500);
 },{passive:true});
 w.addEventListener('pointermove',e=>{
  if(!st||e.pointerId!==st.id)return;
  const dx=e.clientX-st.x0,dy=e.clientY-st.y0;st.dx=dx;st.dy=dy;
  if(!st.mode){
   if(Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)*1.5){st.mode='h';clearTimeout(hold)}
   else if(inFs()&&Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)*1.5){st.mode='v';clearTimeout(hold)}
  }
  if(st.mode==='h'&&sess.vod){const d=Math.round(dx/st.W*120);gtoast((d>=0?'+':'-')+fmtS(Math.abs(d)),500)}
  if(st.mode==='v'){v.muted=false;v.volume=clamp(st.vol0-dy/st.H*1.3,0,1);gtoast('Volume '+Math.round(v.volume*100)+'%',500)}
 },{passive:true});
 const end=e=>{
  if(!st||e.pointerId!==st.id)return;clearTimeout(hold);const s=st;st=null;
  if(e.type==='pointercancel'){if(s.mode==='speed')v.playbackRate=rate0;return}
  if(s.mode==='speed'){v.playbackRate=rate0;return}
  if(s.mode==='h'){
   if(sess.vod){const d=Math.round(s.dx/s.W*120);if(Math.abs(d)>=3)seekBy(d)}
   else if(Math.abs(s.dx)>=90&&Math.abs(s.dy)<80){step(s.dx<0?1:-1);setTimeout(()=>gtoast($('title').textContent,1400),150)}
   return;
  }
  if(s.mode==='v')return;
  if(Date.now()-s.t0<300&&Math.abs(s.dx)<10&&Math.abs(s.dy)<10){                  /* a tap: two quick taps = skip or play/pause */
   const now=Date.now();
   if(now-last.t<320&&Math.abs(e.clientX-last.x)<70){
    last.t=0;const f=s.x/s.W,t0=v.currentTime,p0=v.paused;
    setTimeout(()=>{if(Math.abs(v.currentTime-t0)>4||v.paused!==p0)return;      /* Chrome's own double-tap already did it: do not do it twice */
     if(f<.33)seekBy(-10);else if(f>.67)seekBy(10);else{v.paused?v.play().catch(()=>{}):v.pause()}},130);
   }else last={t:now,x:e.clientX,y:e.clientY};
  }
 };
 w.addEventListener('pointerup',end,{passive:true});w.addEventListener('pointercancel',end,{passive:true});
 v.addEventListener('playing',()=>{try{if(!localStorage.getItem('mmn_tip')){localStorage.setItem('mmn_tip','1');gtoast('Tip: swipe left or right to change channel. Double-tap the sides to skip 10 s.',4200)}}catch(e){}},{once:true});
})();
const pm=u=>{const b=px(u);if(!window.IPTV_PROXY||!sess||!sess.meta)return b;const m=sess.meta,t=(m.series?m.series+' · ':'')+m.name;return b+'&n='+encodeURIComponent(t.slice(0,80))+'&k='+(sess.vod?(m.kind==='episode'?'episode':'movie'):'live')};
function tryMode(orig,modes,k){
 const url=pm(orig);
 teardown();
 const tok=++modeTok;
 const libThen=(n,fn)=>ensureLib(n).then(()=>{if(tok===modeTok)fn()}).catch(()=>{if(tok===modeTok){lastErr=(lastErr?lastErr+' | ':'')+'could not load the '+n+' library';next()}});
 if(k>=modes.length){
  if(window.IPTV_PROXY){status('Checking why this stream failed…');diagnose(orig).then(m=>{if(sess&&sess.orig===orig)status(m,'err')});}
  else{const mixed=location.protocol==='https:'&&orig.startsWith('http:');
  status(mixed?'Blocked: this page is HTTPS but the stream is HTTP. Run the proxy server (see setup notes).':'This stream won’t play. It may be offline or blocked in your region. Try another channel.','err');}
  return;
 }
 const m=modes[k],next=()=>tryMode(orig,modes,k+1);
 const bad=()=>{if(sess&&sess.started&&!sess.vod)reconnect('connection lost');else next()};
 if(sess){sess.k=k;sess.lastTs=Date.now()}
 status('Connecting…');
 const go=()=>{const p=v.play();if(p&&p.catch)p.catch(()=>{})};
(function(){const w=$('vwrap');let t=0;const act=()=>{w.classList.add('act');clearTimeout(t);t=setTimeout(()=>w.classList.remove('act'),3000)};['pointermove','pointerdown','touchstart','keydown'].forEach(ev=>w.addEventListener(ev,act,{passive:true}))})();
v.onplaying=()=>{if(!/^Resumed/.test(st.textContent))status('');if(sess)sess.started=true;onStarted();v.classList.toggle('islive',!!(mp&&sess&&!sess.vod));if(mp&&sess&&!sess.vod&&!sess.cushioned){sess.cushioned=true;cushion(8)}$('live').hidden=!(!isFinite(v.duration)||mp)};v.onwaiting=()=>{dlog('waiting for data');status('Buffering…');if(mp&&sess&&!sess.vod&&sess.started)cushion(4)};
 v.ontimeupdate=()=>{if(sess&&v.currentTime!==sess.lastT){sess.lastT=v.currentTime;sess.lastTs=Date.now();sess.fails=0}};
 if(m==='hls'||m==='hlsalt'){
  const hurl=m==='hlsalt'?pm(orig.replace(/\.ts(\?.*)?$/i,'.m3u8')):url;
  libThen('hls',()=>{if(window.Hls&&Hls.isSupported()){
   hls=new Hls({lowLatencyMode:false,liveSyncDurationCount:4,liveMaxLatencyDurationCount:12,maxBufferLength:40,maxMaxBufferLength:90,backBufferLength:TS_BACK,maxBufferHole:0.5,nudgeMaxRetry:8,manifestLoadingMaxRetry:1,manifestLoadingTimeOut:8000,levelLoadingMaxRetry:8,fragLoadingMaxRetry:8,fragLoadingRetryDelay:800,enableWorker:true});
   const h=hls;
   hls.loadSource(hurl);hls.attachMedia(v);
   hls.on(Hls.Events.MANIFEST_PARSED,go);
   hls.on(Hls.Events.ERROR,(ev,d)=>{
    if(!d.fatal)return;console.warn('[hls]',d.details);lastErr=(lastErr?lastErr+' | ':'')+'hls '+(d.details||'');
    if(d.type===Hls.ErrorTypes.NETWORK_ERROR&&h._retry<4){h._retry++;setTimeout(()=>{if(hls===h)h.startLoad()},1000*h._retry);return}
    if(d.type===Hls.ErrorTypes.MEDIA_ERROR&&h._media<3){h._media++;h.recoverMediaError();return}
    bad();
   });
   hls.on(Hls.Events.FRAG_LOADED,()=>{h._retry=0});
   h._retry=0;h._media=0;
  }else next()});
 }else if(m==='native'){
  if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=url;v.onerror=bad;go()}else next();
 }else if(m==='ts'||m==='flv'||m==='tsalt'||m==='tstx'){
  const turl=m==='tsalt'?pm(orig.replace(/\.m3u8(\?.*)?$/i,'.ts')):m==='tstx'?pm(/\.m3u8(\?.*)?$/i.test(orig)?orig.replace(/\.m3u8(\?.*)?$/i,'.ts'):orig)+'&tx=1':url;
  libThen('mpegts',()=>{if(window.mpegts&&mpegts.isSupported()){
   mp=mpegts.createPlayer({type:m==='flv'?'flv':'mpegts',isLive:true,url:turl},{enableWorker:true,enableStashBuffer:true,stashInitialSize:393216,liveBufferLatencyChasing:false,autoCleanupSourceBuffer:true,autoCleanupMaxBackwardDuration:TS_BACK+20,autoCleanupMinBackwardDuration:TS_BACK,reuseRedirectedURL:true});
   mp.attachMediaElement(v);mp.load();
   {const E=mpegts.Events;mp.on(E.STATISTICS_INFO,s=>{dspeed=Math.round(s.speed||0);if(s.speed>20)tsRate=tsRate?tsRate*.9+s.speed*1024*.1:s.speed*1024});E.LOADING_COMPLETE&&mp.on(E.LOADING_COMPLETE,()=>dlog('server closed the stream'));E.RECOVERED_EARLY_EOF&&mp.on(E.RECOVERED_EARLY_EOF,()=>dlog('connection dropped, recovered'))}
   mp.on(mpegts.Events.ERROR,(t,d,i)=>{const e='ts '+t+'/'+d+(i&&i.msg?' - '+i.msg:'');console.warn('[mpegts]',t,d,i);lastErr=(lastErr?lastErr+' | ':'')+e;
    if(m!=='tstx'&&window.IPTV_PROXY&&/ac-3|ec-3|addSourceBuffer|codecs=/i.test(e)&&sess&&!modes.includes('tstx')){TX.add(orig);modes.splice(k+1,0,'tstx');dlog('audio not supported by browser - converting on server')}
    bad()});
   go();
  }else next()});
 }else{
  v.src=url;v.onerror=bad;go();
 }
}
const DBG=/[?&]debug=1/.test(location.search),dl=[];let dspeed=0;
function dlog(m){dl.push(new Date().toLocaleTimeString()+' '+m);if(dl.length>8)dl.shift()}
if(DBG){$('dbg').hidden=false;setInterval(()=>{let a=0;try{const b=v.buffered;if(b.length)a=b.end(b.length-1)-v.currentTime}catch(e){}
 let rg='';try{const b=v.buffered;for(let i=Math.max(0,b.length-3);i<b.length;i++)rg+=' ['+b.start(i).toFixed(1)+'-'+b.end(i).toFixed(1)+']'}catch(e){}
 $('dbg').textContent='mode '+(sess?sess.modes[sess.k]:'-')+' | download '+dspeed+' KB/s | time '+v.currentTime.toFixed(1)+' | buffer ahead '+(a>3600?'JUMP':a.toFixed(1)+'s')+' | paused '+v.paused+'\nbuffered ranges:'+rg+'\n'+dl.join('\n')},500)}
function reconnect(why){
 dlog('reconnect: '+why);
 if(!sess)return;
 if(au){if(++sess.fails<=6)audPlay(v.currentTime);return}
 if(++sess.fails>6){status('Stream keeps dropping. The channel may be offline, or your provider limits simultaneous connections.','err');sess=null;return}
 status('Reconnecting… ('+why+')');
 const s=sess,k=s.k;s.started=false;
 setTimeout(()=>{if(sess===s)tryMode(s.orig,s.modes,k)},Math.min(1000*s.fails,5000));
}

function onStarted(){
 if(!sess||!sess.meta)return;
 if(sess.vod&&sess.resumeAt&&!sess.resumed){
  sess.resumed=true;sess.guard=Date.now()+4000;const at=sess.resumeAt;
  v.addEventListener('seeked',()=>{status('Resumed from '+fmtT(at)+' · press 0 to start over');setTimeout(()=>{if(/^Resumed/.test(st.textContent))status('')},4500)},{once:true});
  try{v.currentTime=at}catch(e){}
 }
 if(!sess.logged){sess.logged=true;histSave(sess.meta,sess.vod?(sess.resumeAt||0):0,sess.vod&&isFinite(v.duration)?v.duration:0,false)}
}
let lastSave=0;
function savePos(force){
 if(!sess||!sess.vod||!sess.meta||!sess.started)return;
 if(sess.guard&&Date.now()<sess.guard)return;          /* wait for the resume jump to finish */
 const d=v.duration,t=v.currentTime;if(!isFinite(d)||d<=0||!isFinite(t))return;
 if(!force&&Date.now()-lastSave<5000)return;lastSave=Date.now();
 const done=t/d>0.95||d-t<30;
 histSave(sess.meta,done?0:t,d,done);
}
v.addEventListener('timeupdate',()=>savePos(false));
v.addEventListener('pause',()=>savePos(true));
v.addEventListener('ended',()=>{if(au&&au.dur&&v.currentTime<au.dur-90)return;if(sess&&sess.vod&&sess.meta)histSave(sess.meta,0,isFinite(v.duration)?v.duration:0,true)});
addEventListener('pagehide',()=>savePos(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)savePos(true)});
setInterval(()=>{ /* watchdog: never-started streams advance to the next mode; frozen picture reconnects */
 if(!sess||sess.vod)return;
 if(!sess.started){const mm=sess.modes[sess.k]||'';if(Date.now()-sess.lastTs>(/^(ts|tsalt|flv|tstx)$/.test(mm)?30000:12000))tryMode(sess.orig,sess.modes,sess.k+1);return}
 if(v.paused||v.seeking)return;
 if(Date.now()-sess.lastTs>10000)reconnect('stalled');
},2000);
/* ---- audio language: hls.js tracks, or the browser's own audioTracks (Safari and some TVs) ---- */
function audList(){
 if(hls&&hls.audioTracks&&hls.audioTracks.length>1)return hls.audioTracks.map((t,i)=>({name:t.name||t.lang,on:i===hls.audioTrack,set:()=>hls.audioTrack=i}));
 const a=v.audioTracks;if(!a||a.length<2)return [];
 return Array.from(a,(t,i)=>({name:t.label||t.language,on:t.enabled,set:()=>{for(let j=0;j<a.length;j++)a[j].enabled=j===i}}));
}
let audSig='';
setInterval(()=>{const el=$('aud'),l=audList(),sig=l.map(t=>t.name+(t.on?'*':'')).join('|');if(sig===audSig)return;audSig=sig;
 el.hidden=!l.length;el.innerHTML=l.map((t,i)=>'<option value="'+i+'"'+(t.on?' selected':'')+'>Audio: '+esc(t.name||'Track '+(i+1))+'</option>').join('')},1000);
$('aud').onchange=e=>{const t=audList()[+e.target.value];if(t)t.set()};

/* ---- server audio switching (MP4/MKV): the stream starts at `base`, so currentTime and duration are offset ---- */
const MP=HTMLMediaElement.prototype,CT=Object.getOwnPropertyDescriptor(MP,'currentTime');
let au=null;
function audReset(){if(au){delete v.currentTime;delete v.duration;au=null}$('audbar').hidden=true;$('audt').hidden=true;v.classList.remove('islive');v.controls=true}
function audPlay(t){if(!au||!sess)return;au.base=Math.max(0,Math.min(t,au.dur?au.dur-5:t));sess.lastTs=Date.now();status('Loading audio…');
 v.src=location.origin+'/remux?u='+encodeURIComponent(sess.orig)+'&a='+au.a+'&t='+au.base.toFixed(1)+'&k=episode&n='+encodeURIComponent($('title').textContent);
 v.onerror=()=>status('This audio track could not be played. Pick another, or choose the episode again.','err');
 v.addEventListener('playing',()=>status(''),{once:true});v.play().catch(()=>{})}
const audCut=()=>{if(au&&au.dur&&v.currentTime<au.dur-90){audPlay(v.currentTime);return true}return false};
$('audb').onclick=async()=>{
 if(!sess||!sess.vod)return;const s=sess,at=v.currentTime,old=au?au.a:-1;
 v.onerror=null;v.pause();audReset();v.removeAttribute('src');v.load();status('Reading audio languages…');   /* free the provider connection first */
 let j=null;try{const r=await fetch('/tracks?u='+encodeURIComponent(s.orig));if(r.ok)j=await r.json()}catch(e){}
 if(sess!==s)return;
 au={a:Math.max(0,old),base:0,dur:j?j.duration:0,at};
 Object.defineProperty(v,'currentTime',{configurable:true,get:()=>au.base+CT.get.call(v),set:x=>{const n=x-au.base,b=v.buffered;for(let i=0;i<b.length;i++)if(n>=b.start(i)&&n<=b.end(i))return CT.set.call(v,n);audPlay(x)}});
 Object.defineProperty(v,'duration',{configurable:true,get:()=>au.dur||NaN});
 v.classList.add('islive');$('audbar').hidden=!au.dur;v.controls=!au.dur;s.resumed=true;
 if(!j){audPlay(at);setTimeout(()=>status('Could not read the audio languages for this title.','err'),1500);return}
 const el=$('audt'),nm=(t,i)=>t.title||({hin:'Hindi',eng:'English',spa:'Spanish',tam:'Tamil',tel:'Telugu',fre:'French',ger:'German',ara:'Arabic',jpn:'Japanese',kor:'Korean'})[t.lang]||t.lang||'Track '+(i+1);
 el.innerHTML=j.tracks.map((t,i)=>'<option value="'+i+'">Audio: '+esc(nm(t,i))+'</option>').join('');el.value=au.a;el.hidden=j.tracks.length<2;
 audPlay(at);
};
$('audt').onchange=e=>{if(!au)return;au.a=+e.target.value;audPlay(v.currentTime)};
$('audp').onclick=()=>v.paused?v.play():v.pause();
$('audm').onclick=()=>{v.muted=!v.muted};
$('audf').onclick=()=>$('fs').click();
$('audr').onchange=e=>{if(au)v.currentTime=au.dur*e.target.value/1000};
setInterval(()=>{$('audb').hidden=!(window.IPTV_PROXY&&sess&&sess.vod&&$('audt').hidden&&$('aud').hidden);
 if(au&&au.dur){$('audp').textContent=v.paused?'▶':'❚❚';$('audm').textContent=v.muted?'🔇':'🔊';if(document.activeElement!==$('audr'))$('audr').value=1000*v.currentTime/au.dur;$('audl').textContent=fmtT(v.currentTime)+' / '+fmtT(au.dur)}},500);

v.addEventListener('ended',()=>{if(!sess||audCut())return;if(sess.vod){if(mode==='episodes')step(1)}else reconnect('stream ended')});
addEventListener('online',()=>{if(sess&&!sess.vod)reconnect('back online')});

/* ---------- Controls ---------- */
const step=d=>{if(!view.length)return;let p=view.findIndex(x=>x.i===cur);p=(p+d+view.length)%view.length;playIndex(view[p].i);const el=list.querySelector('li.on');if(el)el.scrollIntoView({block:'nearest'})};
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
$('fs').onclick=()=>{const w=$('vwrap');
 if(document.fullscreenElement||document.webkitFullscreenElement){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
 else if(w.requestFullscreen)w.requestFullscreen();
 else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen(); /* iPhone */
};
$('pip').onclick=()=>{
 if(document.pictureInPictureEnabled&&!v.disablePictureInPicture){document.pictureInPictureElement?document.exitPictureInPicture():v.requestPictureInPicture().catch(()=>{})}
 else if(v.webkitSetPresentationMode)v.webkitSetPresentationMode(v.webkitPresentationMode==='picture-in-picture'?'inline':'picture-in-picture');
 else status('Picture-in-picture is not supported on this browser.','err');
};
document.addEventListener('keydown',e=>{
 if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
 const k=e.key;if(!document.body.classList.contains('watch')&&k!=='?')return;
 if(k==='ArrowUp'||k==='ChannelUp'||k==='PageUp'){e.preventDefault();step(-1)}
 else if(k==='ArrowDown'||k==='ChannelDown'||k==='PageDown'){e.preventDefault();step(1)}
 else if(k==='f'||k==='F')$('fs').click();
 else if(k==='m'||k==='M')v.muted=!v.muted;
 else if(k==='0'&&sess&&sess.vod){v.currentTime=0}
 else if(k==='ArrowLeft'||k==='j'||k==='J'){e.preventDefault();seekBy(-10)}
 else if(k==='ArrowRight'||k==='l'||k==='L'){e.preventDefault();seekBy(10)}
 else if(k==='End'&&isLiveNow()){e.preventDefault();goLive()}
 else if(k==='p'||k==='P')$('pip').click();
 else if(k==='?'&&!$('kdlg').open)$('kdlg').showModal();
 else if(k==='t'||k==='T')$('thr').click();
 else if(k===' '){e.preventDefault();v.paused?v.play():v.pause()}
});
/* ---------- Sections (Live TV, Movies, Series, Sports) ---------- */
const TN={live:'Live TV',movies:'Movies',series:'Series',sports:'Sports'};
const SPORT_G=/sport|football|soccer|cricket|nba|nfl|nhl|mlb|ufc|wwe|boxing|tennis|golf|\bf1\b|formula|racing|motogp|fight|wrestling/i;
const SPORT_N=/\b(sports?|espn|bein|dazn|eurosport|ufc|wwe)\b/i;
const isSport=c=>SPORT_G.test(c.group)||SPORT_N.test(c.name);
function classify(c){const g=c.group||'';if(/movie|film|vod|cinema/i.test(g))return'movies';if(/series|season|episode/i.test(g))return'series';return'live'}
const arr=x=>Array.isArray(x)?x:[];
const catMap=a=>{const m={};arr(a).forEach(c=>m[c.category_id]=c.category_name);return m};
async function getJson(url){
 const r=await fetch(px(url));
 if(!r.ok)throw new Error('Server answered HTTP '+r.status);
 return r.json();
}
async function fetchSection(tab){
 const A=acct,api=A.api,pre=A.base,cr=A.eu+'/'+A.ep+'/';
 if(A.cache[tab])return A.cache[tab];
 let out;
 if(tab==='sports')out=(await fetchSection('live')).filter(isSport);
 else if(tab==='live'){
  const [c,st]=await Promise.all([getJson(api+'&action=get_live_categories'),getJson(api+'&action=get_live_streams')]);const cm=catMap(c);
  out=arr(st).map(x=>({name:x.name||'Untitled',logo:x.stream_icon||'',group:cm[x.category_id]||'Other',kind:'live',url:pre+'/live/'+cr+x.stream_id+'.'+A.fmt}));
 }else if(tab==='movies'){
  const [c,st]=await Promise.all([getJson(api+'&action=get_vod_categories'),getJson(api+'&action=get_vod_streams')]);const cm=catMap(c);
  out=arr(st).sort((a,b)=>(+b.added||0)-(+a.added||0)).map(x=>({name:x.name||'Untitled',logo:x.stream_icon||'',group:cm[x.category_id]||'Other',kind:'vod',url:pre+'/movie/'+cr+x.stream_id+'.'+(x.container_extension||'mp4')}));
 }else{
  const [c,st]=await Promise.all([getJson(api+'&action=get_series_categories'),getJson(api+'&action=get_series')]);const cm=catMap(c);
  out=arr(st).sort((a,b)=>(+b.last_modified||0)-(+a.last_modified||0)).map(x=>({name:x.name||'Untitled',logo:x.cover||'',group:cm[x.category_id]||'Other',kind:'series',series_id:x.series_id,url:'series:'+x.series_id}));
 }
 return A.cache[tab]=out;
}
async function showSection(tab){
 const id=++loadId;
 stack=[];mode='';gsaved=null;gsec='';gbusy++;$('back').hidden=true;$('q').value='';
 const tb=[...$('tabs').children];
 $('tabs').hidden=false;tb.forEach(b=>{b.classList.toggle('on',b.dataset.t===tab);b.setAttribute('aria-selected',b.dataset.t===tab)});
 if(!acct){
  const n={live:0,movies:0,series:0,sports:0};
  m3u.forEach(c=>{n[c.sec]++;if(c.sec==='live'&&isSport(c))n.sports++});
  tb.forEach(b=>b.hidden=!n[b.dataset.t]);$('scope').hidden=tb.filter(b=>!b.hidden).length<2;scopeUI();
  setChannels(m3u.filter(c=>tab==='sports'?(c.sec==='live'&&isSport(c)):c.sec===tab),tab);return;
 }
 tb.forEach(b=>b.hidden=false);$('scope').hidden=false;scopeUI();
 status('Loading '+TN[tab]+'…');if(!acct.cache[tab])skel();
 try{
  const out=await fetchSection(tab);
  if(id!==loadId)return;
  status('');setChannels(out,tab);
 }catch(e){if(id===loadId){status('');list.innerHTML='';const em=$('empty');em.style.display='block';em.innerHTML='<p>Could not load '+TN[tab]+'. '+esc(e.message)+'</p><button class="pri" id="retry">Try again</button>';$('retry').onclick=()=>showSection(tab)}}
}
$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b)showSection(b.dataset.t)};
async function openSeries(c){
 status('Loading episodes…');
 try{
  const d=await getJson(acct.api+'&action=get_series_info&series_id='+encodeURIComponent(c.series_id));
  const eps=[];
  Object.entries(d.episodes||{}).forEach(([sn,list])=>arr(list).forEach(e=>eps.push({
   s:+sn||0,e:+e.episode_num||0,name:'S'+sn+' E'+(e.episode_num||'?')+' · '+(e.title||'Episode'),
   logo:(e.info&&e.info.movie_image)||c.logo,group:'Season '+sn,kind:'episode',series:c.name,
   url:acct.base+'/series/'+acct.eu+'/'+acct.ep+'/'+e.id+'.'+(e.container_extension||'mp4')})));
  if(!eps.length)throw new Error('No episodes found for this series.');
  eps.sort((a,b)=>a.s-b.s||a.e-b.e);
  stack.push({list:channels,tab:curTab,g:mode==='gsearch',q:$('q').value});mode='episodes';
  $('back').hidden=false;$('q').value='';status('');
  setChannels(eps,curTab);$('sub').textContent=c.name;
 }catch(e){status(e.message,'err')}
}
function showRecent(){
 const items=histFor(curTab);
 if(!items.length){status('Nothing watched yet in '+TN[curTab]+' on this device.');setTimeout(()=>status(''),3000);return}
 stack.push({list:channels,tab:curTab});mode='recent';
 $('back').hidden=false;$('q').value='';
 setChannels(items,curTab);$('sub').textContent='Recently watched';
}
$('back').onclick=()=>{
 const p=stack.pop();if(!p)return;
 if(p.g&&!stack.length){mode='gsearch';$('back').hidden=true;$('q').value=p.q;channels=p.list;cur=-1;limit=300;gridMode=false;curTab='all';render();return}
 mode=stack.length?'episodes':'';$('back').hidden=!stack.length;$('q').value='';
 setChannels(p.list,p.tab);
};

/* ---------- Xtream Codes ---------- */
const xm=(t,err)=>{const e=$('xmsg');e.textContent=t;e.style.color=err?'var(--err)':'var(--dim)'};
$('xt').onclick=()=>{
 try{const s=JSON.parse(localStorage.getItem('iptv_xt')||'null');if(s){$('xs').value=s.s;$('xu').value=s.u;$('xp').value=s.p;$('xfmt').value=s.f||'m3u8'}}catch(e){}
 xm('');$('xdlg').showModal();
};
$('xgo').onclick=async()=>{
 let s=$('xs').value.trim(),u=$('xu').value.trim(),p=$('xp').value.trim();
 const fmt=$('xfmt').value;
 if(!s||!u||!p){xm('Enter the server URL, username and password.',1);return}
 if(!/^https?:\/\//i.test(s))s='http://'+s;
 s=s.replace(/\/(player_api|get|c|portal|panel_api)\.php.*$/i,'').replace(/\/c\/?$/,'').replace(/\/+$/,'');
 const eu=encodeURIComponent(u),ep=encodeURIComponent(p);
 const api=s+'/player_api.php?username='+eu+'&password='+ep;
 $('xgo').disabled=true;xm('Connecting…');
 try{
  const info=await getJson(api);
  if(!info.user_info||String(info.user_info.auth)!=='1')throw new Error('Login failed. Check the username and password.');
  const ui=info.user_info;
  try{if($('xrem').checked)localStorage.setItem('iptv_xt',JSON.stringify({s,u,p,f:fmt}));else localStorage.removeItem('iptv_xt')}catch(e){}
  acct={base:s,eu,ep,fmt,api,cache:{},user:ui};m3u=[];
  $('xdlg').close();
  const exp=ui.exp_date?new Date(ui.exp_date*1000).toLocaleDateString():'no expiry';
  showSection('live').then(()=>{runHandoff()});
  setTimeout(()=>{if(acct&&acct.user===ui&&!$('status').textContent)status('Signed in · '+ui.status+' · expires '+exp);setTimeout(()=>status(''),3500)},600);
 }catch(e){
  const net=e instanceof TypeError;
  const mixed=location.protocol==='https:'&&s.startsWith('http:');
  xm(net?(mixed?'Blocked: this page is HTTPS but the server is HTTP. Use the proxy server (see setup notes).':'Could not reach the server. Run it through the proxy: start server.js (node server.js) and open http://localhost:8787 instead of this file.'):e.message,1);
 }finally{$('xgo').disabled=false}
};

/* ---- access code session: show who/when, and go back to the gate if access ended ---- */
function expBanner(s,d){
 const b=$('exb'),key='mmn_exx';let off=false;try{off=localStorage.getItem(key)===new Date().toDateString()}catch(e){}
 const hide=h=>{b.hidden=h;document.body.classList.toggle('hasb',!h)};
 if(d>3||off){hide(true);return}
 $('exbt').textContent=d<=1?'Your access ends within a day. Ask for a renewal so you keep watching.':'Your access ends in '+d+' days. Ask for a renewal so you keep watching.';
 $('excopy').textContent='Copy renewal message';
 $('excopy').onclick=async()=>{const m='Hi, my MMN access'+(s.name?' ('+s.name+')':'')+' ends on '+new Date(s.expires).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})+'. Please renew it.';try{await navigator.clipboard.writeText(m);$('excopy').textContent='Copied'}catch(e){prompt('Copy this message and send it to the owner:',m)}};
 $('exx').onclick=()=>{hide(true);try{localStorage.setItem(key,new Date().toDateString())}catch(e){}};
 hide(false)}
async function checkSession(){
 if(!window.IPTV_PROXY)return;
 try{
  const r=await fetch('/session',{cache:'no-store'});
  if(r.status===401){const j=await r.json().catch(()=>({}));location.href='/gate?why='+encodeURIComponent(['expired','revoked','devices','paused','signedout'].includes(j.error)?j.error:'expired');return}
  const s=await r.json();
  const box=$('acc');if(!s.name){box.hidden=true;return}
  let t=s.name;
  if(s.expires){const d=Math.ceil((s.expires-Date.now())/86400000);t+=' · '+(d>90?'until '+new Date(s.expires).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):d>1?d+' days left':d===1?'1 day left':'expires today');box.classList.toggle('soon',d<=3);expBanner(s,d)}
  $('accT').textContent=t;box.hidden=false;if(!s.expires)$('exb').hidden=true;
 }catch(e){}
}
checkSession();setInterval(checkSession,300000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkSession()});
$('xout').onclick=()=>{try{localStorage.removeItem('iptv_xt')}catch(e){}acct=null;location.reload()};
/* sign in automatically when this device has a saved login */
(function(){
 let s=null;try{s=JSON.parse(localStorage.getItem('iptv_xt')||'null')}catch(e){}
 if(!s||!s.s||!s.u||!s.p)return;
 $('xs').value=s.s;$('xu').value=s.u;$('xp').value=s.p;$('xfmt').value=s.f||'m3u8';
 status('Signing in…');
 Promise.resolve($('xgo').onclick()).then(()=>{
  if(!acct){status('Could not sign in automatically: '+($('xmsg').textContent||'unknown error')+' Open Xtream login to check your details.','err');setTimeout(()=>{if(!acct)status('')},9000)}
 });
})();
setView(false);render();renderCW();
})();
</script>
</body>
</html>
