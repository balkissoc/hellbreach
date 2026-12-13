// A press is latched until a simulation tick can consume it. Multiple input
// sources share a trigger without releasing one another.
export class FireTrigger {
 private held=new Set<string>();private pending=false;
 press(source:string){if(!this.held.has(source)){this.held.add(source);this.pending=true}}
 release(source:string){this.held.delete(source)}
 poll(ready:boolean){if(!ready||(!this.pending&&!this.held.size))return false;this.pending=false;return true}
 clear(){this.held.clear();this.pending=false}
}
export class Input {
 keys=new Set<string>();pressed=new Set<string>();trigger=new FireTrigger();dx=0;dy=0;
 constructor(canvas:HTMLCanvasElement){
 const locked=()=>document.pointerLockElement===canvas;
 const focused=()=>locked()||document.activeElement===canvas;
 window.addEventListener('keydown',e=>{if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ControlLeft','ControlRight','Tab','KeyF'].includes(e.code)&&focused())e.preventDefault();if(!e.repeat)this.pressed.add(e.code);this.keys.add(e.code);if(e.code==='KeyF'&&focused())this.trigger.press('keyboard')});
 window.addEventListener('keyup',e=>{this.keys.delete(e.code);if(e.code==='KeyF')this.trigger.release('keyboard')});
 window.addEventListener('blur',()=>this.clear());
 document.addEventListener('pointerlockchange',()=>this.clear());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)this.clear()});
 document.addEventListener('mousemove',e=>{if(locked()||(focused()&&(e.buttons&2)!==0)){this.dx+=e.movementX;this.dy+=e.movementY}});
 // Capture at window level: pointer lock retargeting and engine handlers must
 // not prevent input from reaching the game. Pointer and mouse events are
 // deduplicated by the shared source name.
 const press=(e:MouseEvent)=>{if(e.button===0&&(locked()||e.target===canvas)){canvas.focus();this.trigger.press('mouse');e.preventDefault()}};
 const release=(e:MouseEvent)=>{if(e.button===0)this.trigger.release('mouse')};
 window.addEventListener('pointerdown',press,true);window.addEventListener('mousedown',press,true);
 window.addEventListener('pointerup',release,true);window.addEventListener('mouseup',release,true);
 window.addEventListener('pointercancel',()=>this.trigger.release('mouse'),true);
 canvas.addEventListener('contextmenu',e=>e.preventDefault())
 }
 down(...keys:string[]){return keys.some(k=>this.keys.has(k))}
 take(key:string){const v=this.pressed.has(key);this.pressed.delete(key);return v}
 end(){this.pressed.clear();this.dx=this.dy=0}
 clear(){this.keys.clear();this.pressed.clear();this.trigger.clear();this.dx=this.dy=0}
}
