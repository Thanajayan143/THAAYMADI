import { toast } from 'sonner';
import { useMotionPreference } from '@/hooks/useMotionPreference';
import { useLanguage } from '@/hooks/useLanguage';
export default function MotionToggle(){const {preference,setPreference}=useMotionPreference();const {t}=useLanguage();return <label className="flex min-h-12 cursor-pointer items-center gap-3 text-sm"><input type="checkbox" className="h-5 w-5 accent-primary" checked={preference} onChange={e=>{try{setPreference(e.target.checked);}catch{toast.error(t('failed'));}}}/>{t('motion')}</label>;}
