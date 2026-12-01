(function(root){
const roster={Top:['Aatrox','Gnar','Jax','Kennen','Renekton','Ornn','Gwen','K’Sante','Camille','Fiora','Gragas','Sion','Rumble','Jayce','Malphite'],Jungle:['Sejuani','Vi','Maokai','Lee Sin','Wukong','Poppy','Viego','Xin Zhao','Nocturne','Jarvan IV','Nidalee','Kindred','Elise','Lillia','Graves'],Mid:['Ahri','Azir','Orianna','Syndra','Taliyah','Hwei','Akali','Sylas','Viktor','Ryze','Twisted Fate','LeBlanc','Galio','Zoe','Anivia'],ADC:['Jinx','Kai’Sa','Ezreal','Varus','Ashe','Xayah','Kalista','Miss Fortune','Caitlyn','Draven','Lucian','Sivir','Tristana','Aphelios','Zeri'],Support:['Rakan','Nautilus','Leona','Braum','Rell','Alistar','Lulu','Bard','Thresh','Karma','Renata Glasc','Milio','Nami','Janna','Soraka']};
const all=Object.values(roster).flat(); const order=['B ban','R ban','B ban','R ban','B ban','R ban','B pick','R pick','R pick','B pick','B pick','R pick','R ban','B ban','R ban','B ban','R pick','B pick','B pick','R pick'];
function create(){return {game:1,history:[],actions:[],mode:5};}
function locked(s){return new Set(s.history.flatMap(g=>g.actions.filter(a=>a.type==='pick').map(a=>a.name)));}
function available(s,n){return all.includes(n)&&!locked(s).has(n)&&!s.actions.some(a=>a.name===n)&&s.actions.length<order.length;}
function act(s,n){if(!available(s,n))throw Error('Champion unavailable');const [side,type]=order[s.actions.length].split(' ');return {...s,actions:[...s.actions,{side,type,name:n}]};}
function next(s){if(s.actions.length!==order.length||s.game>=s.mode)throw Error('Cannot advance');return {...s,game:s.game+1,history:[...s.history,{game:s.game,actions:s.actions}],actions:[]};}
function undo(s){return {...s,actions:s.actions.slice(0,-1)};}
function tendency(rows,n){const total=rows.length,picks=rows.filter(r=>r.picks.includes(n)).length,bans=rows.filter(r=>r.bans.includes(n)).length;return {total,picks,bans,rate:total?(picks+bans)/total:0};}
function suggest(s,rows,role){return (roster[role]||all).filter(n=>available(s,n)).map(n=>({name:n,...tendency(rows,n)})).sort((a,b)=>b.rate-a.rate||a.name.localeCompare(b.name));}
const api={roster,all,order,create,locked,available,act,next,undo,tendency,suggest};if(typeof module!=='undefined')module.exports=api;else root.Draft=api;
})(globalThis);
