import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
export default function NavigationEffects(){const {pathname,hash}=useLocation();const {t}=useLanguage();useEffect(()=>{const key=pathname==='/'?'home':pathname.split('/').filter(Boolean).pop()??'home';document.title=`தாய்மடி · ${t(key==='demo'?'dashboard':key)}`;},[pathname,t]);useEffect(()=>{if(hash){const timer=setTimeout(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:'start'}),50);return()=>clearTimeout(timer);}window.scrollTo({top:0,behavior:'instant' as ScrollBehavior});},[pathname,hash]);return null;}
