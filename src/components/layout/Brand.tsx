import { Heart } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
interface BrandProps { compact?:boolean; light?:boolean; }
export default function Brand({compact=false,light=false}:BrandProps) { const {t}=useLanguage();return <span className={`inline-flex items-center gap-3 ${light?'text-white':'text-primary'}`}><span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${light?'bg-white/10':'bg-aqua'}`}><Heart size={24} strokeWidth={1.7}/></span><span><span className="brand block text-[26px] leading-tight">தாய்மடி</span>{!compact&&<span className="mt-1 block text-[10px] font-medium leading-relaxed">{t('smartCare')}</span>}</span></span>; }
