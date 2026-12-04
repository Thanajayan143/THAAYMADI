import { createContext,useContext,useCallback,type ReactNode } from 'react';
import { useStoredState } from '@/hooks/useStoredState';
import type { DemoData } from '@/types';
export const EMPTY_DATA:DemoData={records:[],readings:[],assessments:[],appointments:[],alerts:[],contacts:{phone:'',emergencyName:'',emergencyPhone:'',relationship:'',dueDate:'',consentExport:false},checklist:{},audit:[]};
interface DataContextValue { data:DemoData; update:(change:Partial<DemoData>|((data:DemoData)=>DemoData),action?:string)=>void; }
const DataContext=createContext<DataContextValue|null>(null);
export function DemoDataProvider({children}:{children:ReactNode}){
 const [data,setData]=useStoredState<DemoData>('workspace-v1',EMPTY_DATA);
 const update=useCallback((change:Partial<DemoData>|((data:DemoData)=>DemoData),action?:string)=>setData(old=>{
  const next=typeof change==='function'?change(old):{...old,...change};
  return action?{...next,audit:[{id:crypto.randomUUID(),action,date:new Date().toISOString()},...old.audit].slice(0,100)}:next;
 }),[setData]);
 return <DataContext.Provider value={{data,update}}>{children}</DataContext.Provider>;
}
export function useDemoData(){const context=useContext(DataContext);if(!context)throw new Error('DemoDataProvider required');return context;}
