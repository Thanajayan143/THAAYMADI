import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
interface SafetyNoteProps { local?:boolean; }
export default function SafetyNote({local=false}:SafetyNoteProps){const {t}=useLanguage();return <div className="flex items-start gap-3 rounded-2xl border border-border bg-muted/60 p-4 text-xs leading-relaxed text-subtle"><ShieldCheck size={19} className="mt-0.5 shrink-0 text-primary"/><span>{t(local?'localNotice':'safety')}</span></div>;}
