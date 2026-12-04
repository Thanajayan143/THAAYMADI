import { createContext,useContext,useEffect,useState,useCallback,type ReactNode } from 'react';
import { toast } from 'sonner';
import { LANGUAGES,TEXT,type Language } from '@/constants/translations';
import { load,save } from '@/lib/storage';
interface LanguageContextValue { language:Language; changeLanguage:(code:Language)=>void; t:(key:string)=>string; locale:string; }
const LanguageContext=createContext<LanguageContextValue|null>(null);
export function LanguageProvider({children}:{children:ReactNode}) { const [language,setLanguage]=useState<Language>(()=>{const stored=load<Language>('language','ta');return LANGUAGES.some(l=>l.code===stored)?stored:'ta';}); const index=Math.max(0,LANGUAGES.findIndex(l=>l.code===language));
 useEffect(()=>{document.documentElement.lang=language;},[language]);
 const t=useCallback((key:string)=>TEXT[key]?.[index]??key,[index]);
 const changeLanguage=useCallback((code:Language)=>{setLanguage(code);try{save('language',code);}catch{toast.error(t('failed'));}},[t]);
 return <LanguageContext.Provider value={{language,changeLanguage,t,locale:`${language}-IN`}}>{children}</LanguageContext.Provider>;
}
export function useLanguage(){ const context=useContext(LanguageContext); if(!context)throw new Error('LanguageProvider required');return context; }
