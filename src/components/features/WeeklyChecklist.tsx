import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { useDemoData } from '@/hooks/useDemoData';
import { useDemoProfile } from '@/hooks/useDemoProfile';
import { useDemoMutation } from '@/hooks/useDemoMutation';
interface Props {week:number;}
export default function WeeklyChecklist({week}:Props){const {t}=useLanguage();const {profile}=useDemoProfile();const {data}=useDemoData();const mutate=useDemoMutation();return <section className="card"><h2 className="font-semibold">{t('checklist')}</h2><p className="mb-4 mt-2 text-xs text-subtle">{t('demo')}</p>{profile?['visitPrep','records','nutrition','activity'].map(key=><label key={key} className="flex min-h-14 cursor-pointer items-center gap-3 border-b border-border py-3 text-sm"><input type="checkbox" className="h-5 w-5 shrink-0 accent-primary" checked={data.checklist[`${week}-${key}`]??false} onChange={e=>{const checked=e.target.checked;mutate(old=>({...old,checklist:{...old.checklist,[`${week}-${key}`]:checked}}),'checklist');}}/><span>{t(key)}</span></label>):<Link to="/login" className="btn-secondary">{t('enterDemo')}</Link>}</section>;}
