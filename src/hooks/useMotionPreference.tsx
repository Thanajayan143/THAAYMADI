import { createContext,useContext,useEffect,useState,type ReactNode } from 'react';
import { useStoredState } from '@/hooks/useStoredState';
interface MotionPreference {reduced:boolean;preference:boolean;setPreference:(value:boolean)=>void;}
const MotionContext=createContext<MotionPreference|null>(null);
export function MotionProvider({children}:{children:ReactNode}){const [preference,setPreference]=useStoredState('reduced-motion',false);const [system,setSystem]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);useEffect(()=>{const query=matchMedia('(prefers-reduced-motion: reduce)');const listener=()=>setSystem(query.matches);query.addEventListener('change',listener);return()=>query.removeEventListener('change',listener);},[]);const reduced=preference||system;useEffect(()=>{document.documentElement.dataset.reducedMotion=String(reduced);},[reduced]);return <MotionContext.Provider value={{reduced,preference,setPreference}}>{children}</MotionContext.Provider>;}
export function useMotionPreference(){const value=useContext(MotionContext);if(!value)throw new Error('MotionProvider required');return value;}
