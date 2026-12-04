import { CircleAlert } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
interface Props { visible?:boolean; message?:string; }
export default function FormError({visible,message}:Props){const {t}=useLanguage();return visible?<p role="alert" className="mt-2 flex items-center gap-2 text-sm text-danger"><CircleAlert size={16}/>{message??t('required')}</p>:null;}
