import { useState,useCallback,useRef } from 'react';
import { load,save } from '@/lib/storage';
export function useStoredState<T>(key:string,initial:T){const [value,setValue]=useState<T>(()=>load(key,initial));const current=useRef(value);const update=useCallback((next:T|((old:T)=>T))=>{const result=typeof next==='function'?(next as (old:T)=>T)(current.current):next;save(key,result);current.current=result;setValue(result);},[key]);return [value,update] as const;}

