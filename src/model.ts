// Simulation contracts deliberately avoid rendering and transport dependencies.
export type WeaponId='pistol'|'shotgun'|'plasma';
export interface WeaponSpec {id:WeaponId;name:string;mag:number;damage:number;interval:number;reload:number;pellets:number;spread:number;projectile:boolean}
export const WEAPONS:Record<WeaponId,WeaponSpec>={pistol:{id:'pistol',name:'Viper Pistol',mag:12,damage:24,interval:.28,reload:.85,pellets:1,spread:.008,projectile:false},shotgun:{id:'shotgun',name:'Breach Shotgun',mag:6,damage:15,interval:.72,reload:1.25,pellets:8,spread:.09,projectile:false},plasma:{id:'plasma',name:'Arc Plasma',mag:30,damage:25,interval:.14,reload:1.1,pellets:1,spread:.018,projectile:true}};
export interface WeaponState {owned:boolean;loaded:number;reserve:number}
export interface PlayerState {health:number;armor:number;score:number;key:boolean;secrets:number;weapon:WeaponId;inventory:Record<WeaponId,WeaponState>}
export function newPlayer():PlayerState{return {health:100,armor:25,score:0,key:false,secrets:0,weapon:'pistol',inventory:{pistol:{owned:true,loaded:12,reserve:60},shotgun:{owned:false,loaded:0,reserve:0},plasma:{owned:false,loaded:0,reserve:0}}}}
export function reload(p:PlayerState,id:WeaponId){const w=p.inventory[id],n=Math.min(WEAPONS[id].mag-w.loaded,w.reserve);w.loaded+=n;w.reserve-=n}
export function applyDamage(p:PlayerState,amount:number){const absorbed=Math.min(p.armor,Math.floor(amount*.55));p.armor-=absorbed;p.health=Math.max(0,p.health-(amount-absorbed))}
export function unlock(p:PlayerState,id:WeaponId){const w=p.inventory[id];if(!w.owned){w.owned=true;w.loaded=WEAPONS[id].mag;w.reserve+=id==='shotgun'?18:id==='plasma'?60:24}}
export type Difficulty='easy'|'normal'|'hard';
export const DIFFICULTY={easy:{damage:.65,hp:.8},normal:{damage:1,hp:1},hard:{damage:1.5,hp:1.25}};
export interface InputFrame {forward:number;strafe:number;lookX:number;lookY:number;jump:boolean;crouch:boolean;sprint:boolean;fire:boolean;interact:boolean}
// A future authoritative server can exchange these serialisable snapshots.
export interface ActorSnapshot {id:string;x:number;y:number;z:number;health:number}
export interface WorldSnapshot {tick:number;actors:ActorSnapshot[];doors:string[]}
