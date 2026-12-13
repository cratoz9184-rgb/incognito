(function(){
var G=window.SosieGame;
if(G){
var oa=G.act,od=G.onDisconnect,ov=G.viewFor;
var adv=function(s){while(s.turn<s.order.length&&!G.byId(s,s.order[s.turn]).connected)s.turn++;if(s.turn>=s.order.length)s.phase="choice"};
var fix=function(s,b){if(b==="clues"&&s.phase==="vote")s.phase="choice"};
G.act=function(s,id,a,r){
var b=s.phase,n=s.clues.length,t=a&&a.type;
if(t==="choose"){
if(s.phase!=="choice"||id!==s.hostId)return{ok:false};
if(a.mode==="again"&&(s.sub||0)<3){s.sub=(s.sub||0)+1;s.votes={};s.turn=0;s.phase="clues";adv(s)}else{s.phase="vote"}
return{ok:true}}
if(t==="start"||t==="next")s.sub=0;
var res=oa.call(G,s,id,a,r);
if(s.clues.length>n)s.clues[s.clues.length-1].sub=s.sub||0;
fix(s,b);return res};
G.onDisconnect=function(s,id,r){var b=s.phase;od.call(G,s,id,r);fix(s,b)};
G.viewFor=function(s,id){var v=ov.call(G,s,id);v.sub=s.sub||0;
if(s.phase==="choice"){var m=G.byId(s,id);if(m&&m.role==="civil")v.myWord=s.pair&&s.pair.civil;if(m&&m.role==="undercover")v.myWord=s.pair&&s.pair.uc}
return v};
}
var VC=`function vChoice(v) {
var host = v.me === v.hostId, more = (v.sub || 0) < 3, hp = pl(v, v.hostId);
return '<div class="h" style="text-align:center;font-size:30px;font-weight:800;margin-top:6px">Tout le monde a parlé !</div><div class="muted" style="text-align:center;margin-top:4px;font-size:14px">Manche ' + v.round + (v.sub ? " · Tour " + (v.sub + 1) : "") + '</div><div style="margin-top:14px;display:flex;flex-direction:column;gap:6px">' + clueList(v, v.round) + '</div>' + (host ? '<div style="display:flex;flex-direction:column;gap:10px;margin-top:18px"><button data-choose="vote" class="btn lime">🗳️ Passer au vote</button>' + (more ? '<button data-choose="again" class="btn dark">🔁 Refaire un tour d’indices</button>' : "") + '</div>' : '<div class="card" style="margin-top:18px;text-align:center"><span class="h" style="font-size:19px;font-weight:800">' + esc(hp ? hp.name : "L’hôte") + '</span><div class="muted" style="font-size:14px;margin-top:2px">choisit : voter ou refaire un tour d’indices…</div></div>');
}
function vClues(v) {`.replace(/\n/g," ");
var BD=`document.querySelectorAll("[data-choose]").forEach(function (b) { b.addEventListener("click", function () { act({ type: "choose", mode: b.getAttribute("data-choose") }); }); }); document.querySelectorAll("[data-vote]").forEach(`;
function R(c,a,b){return c.indexOf(a)<0?c:c.replace(a,function(){return b})}
function P2(c){
c=R(c,"function vClues(v) {",VC);
c=R(c,'if (v.phase === "lobby") html = vLobby(v); else if (v.phase === "reveal")','if (v.phase === "lobby") html = vLobby(v); else if (v.phase === "choice") html = vChoice(v); else if (v.phase === "reveal")');
c=R(c,'document.querySelectorAll("[data-vote]").forEach(',BD);
c=R(c,"x.id === id && x.round === v.round;","x.id === id && x.round === v.round && (x.sub || 0) === (v.sub || 0);");
c=R(c,"font-weight:800\">Manche ' + v.round + '</div>' + wordChip(v)","font-weight:800\">Manche ' + v.round + (v.sub ? \" · Tour \" + (v.sub + 1) : \"\") + '</div>' + wordChip(v)");
return c}
var d=Object.getOwnPropertyDescriptor(window,"__code");
if(d&&d.set){Object.defineProperty(window,"__code",{configurable:true,get:d.get,set:function(f){d.set.call(window,function(c){var o=c;try{c=P2(c)}catch(e){c=o}return f(c)})}})}
})();
