// Data-only level format; a future editor can produce this same schema.
export type Tile = '.'|'#'|'D'|'K'|'S';
export type EnemyKind = 'stalker'|'gunner'|'brute'|'warden';
export type PickupKind = 'health'|'armor'|'bullets'|'shells'|'cells'|'key'|'shotgun'|'plasma';
export interface Spawn {x:number; z:number; kind:EnemyKind}
export interface Pickup {x:number; z:number; kind:PickupKind}
export interface LevelData {name:string; width:number; height:number; tiles:Tile[][]; start:{x:number;z:number}; exit:{x:number;z:number}; enemies:Spawn[]; pickups:Pickup[]; platforms:{x:number;z:number;height:number}[]}
export const TILE=3, WALL=3.6;
export function makeLevel():LevelData {
 const width=23,height=17;const tiles:Tile[][]=Array.from({length:height},(_,z)=>Array.from({length:width},(_,x)=>x===0||z===0||x===width-1||z===height-1?'#':'.'));
 for(let z=1;z<height-1;z++){tiles[z][7]='#';tiles[z][15]='#'}
 for(let x=1;x<width-1;x++)tiles[8][x]='#';
 tiles[4][7]='D';tiles[4][15]='D';tiles[8][3]='D';tiles[8][11]='D';tiles[12][7]='D';tiles[12][15]='K';
 for(let x=1;x<=5;x++)tiles[11][x]='#';for(let z=12;z<16;z++)tiles[z][5]='#';tiles[11][3]='S';
 for(const [x,z] of [[3,3],[5,6],[10,3],[12,6],[18,3],[20,6],[10,11],[12,14],[18,10],[20,14]])tiles[z][x]='#';
 return {name:'The Outbreak',width,height,tiles,start:{x:2,z:2},exit:{x:21,z:15},enemies:[{x:5,z:3,kind:'stalker'},{x:5,z:5,kind:'stalker'},{x:10,z:5,kind:'gunner'},{x:13,z:2,kind:'stalker'},{x:18,z:5,kind:'gunner'},{x:20,z:3,kind:'brute'},{x:4,z:9,kind:'stalker'},{x:10,z:13,kind:'brute'},{x:13,z:10,kind:'gunner'},{x:19,z:12,kind:'warden'}],pickups:[{x:2,z:4,kind:'bullets'},{x:6,z:3,kind:'health'},{x:9,z:4,kind:'shotgun'},{x:11,z:2,kind:'shells'},{x:13,z:5,kind:'armor'},{x:21,z:2,kind:'key'},{x:19,z:6,kind:'health'},{x:3,z:13,kind:'plasma'},{x:2,z:14,kind:'cells'},{x:4,z:14,kind:'armor'},{x:11,z:10,kind:'shells'},{x:13,z:13,kind:'health'},{x:16,z:12,kind:'bullets'},{x:17,z:15,kind:'cells'},{x:21,z:10,kind:'health'}],platforms:[{x:11,z:2,height:.55},{x:2,z:14,height:.55},{x:17,z:15,height:.55}]};
}
export function tileAt(l:LevelData,x:number,z:number):Tile{return l.tiles[z]?.[x]??'#'}
export const cell=(v:number)=>Math.floor(v/TILE);
export const centre=(v:number)=>(v+.5)*TILE;
export const doorId=(x:number,z:number)=>`${x},${z}`;
export function blocked(l:LevelData,x:number,z:number,opened:Set<string>):boolean{const t=tileAt(l,x,z);return t==='#'||(t!=='.'&&!opened.has(doorId(x,z)))}
export function path(l:LevelData,start:[number,number],end:[number,number],opened:Set<string>):[number,number][] {
 const q:[number,number][]=[start], seen=new Map<string,[number,number]|null>([[doorId(...start),null]]);let i=0;
 while(i<q.length){const p=q[i++];if(p[0]===end[0]&&p[1]===end[1]){const out:[number,number][]=[];let cur:[number,number]|null=p;while(cur){out.push(cur);cur=seen.get(doorId(...cur))??null}return out.reverse()}
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const n:[number,number]=[p[0]+dx,p[1]+dz],id=doorId(...n);if(!seen.has(id)&&!blocked(l,...n,opened)){seen.set(id,p);q.push(n)}}}return [];
}
export function floorAt(l:LevelData,x:number,z:number):number{return l.platforms.find(p=>p.x===cell(x)&&p.z===cell(z))?.height??0}
