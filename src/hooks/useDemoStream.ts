import { useState,useEffect,useCallback } from 'react';
export interface DemoPoint { time:string; pulse:number; temperature:number; movement:number; }
export function useDemoStream(){const [status,setStatus]=useState<'stopped'|'running'|'paused'>('stopped');const [interval,setIntervalSeconds]=useState(3);const [points,setPoints]=useState<DemoPoint[]>([]);
 const tick=useCallback(()=>setPoints(old=>[...old,{time:new Date().toISOString(),pulse:Math.round(76+Math.random()*10),temperature:Number((36.3+Math.random()*.6).toFixed(1)),movement:Number((Math.random()*.5).toFixed(2))}].slice(-24)),[]);
 useEffect(()=>{if(status!=='running')return;const timer=setInterval(tick,interval*1000);return()=>clearInterval(timer);},[status,interval,tick]);
 const start=()=>{if(!points.length)tick();setStatus('running');};const reset=()=>{setStatus('stopped');setPoints([]);};return {status,interval,setIntervalSeconds,points,start,pause:()=>setStatus('paused'),stop:()=>setStatus('stopped'),reset};}
