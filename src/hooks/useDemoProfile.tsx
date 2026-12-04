import { createContext,useContext,type ReactNode } from 'react';
import { useStoredState } from '@/hooks/useStoredState';
import type { Profile } from '@/types';
interface DemoContextValue { profile:Profile|null; setProfile:(value:Profile|null)=>void; }
const DemoContext=createContext<DemoContextValue|null>(null);
export function DemoProvider({children}:{children:ReactNode}) { const [profile,setProfile]=useStoredState<Profile|null>('profile',null); return <DemoContext.Provider value={{profile,setProfile}}>{children}</DemoContext.Provider>; }
export function useDemoProfile(){const value=useContext(DemoContext);if(!value)throw new Error('DemoProvider required');return value;}
