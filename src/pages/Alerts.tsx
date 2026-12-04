import { ShieldAlert,CheckCheck } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useDemoData } from '@/hooks/useDemoData';
import { useDemoProfile } from '@/hooks/useDemoProfile';
import { useDemoMutation } from '@/hooks/useDemoMutation';
import { formatDate } from '@/lib/format';
import PageHeading from '@/components/features/PageHeading';
import EmptyState from '@/components/features/EmptyState';
import SosControl from '@/components/features/SosControl';
export default function Alerts(){const {t,locale}=useLanguage();const {data}=useDemoData();const {profile}=useDemoProfile();const mutate=useDemoMutation();return <div className="reveal"><PageHeading title={t('alerts')} description={t('sosNotice')} action={<SosControl/>}/><div className="mb-6 rounded-2xl border border-danger/20 bg-rose p-5 text-sm leading-relaxed text-danger">{t('urgentAdvice')}</div><div className="card mb-6"><h2 className="font-semibold">{t('status')}</h2><p className="mt-3 text-sm text-subtle">{t('protocol')}</p><p className="mt-2 text-sm text-subtle">{t('integration')} · SMS / Email / Push</p></div>{data.alerts.length?data.alerts.map(a=><article className="card mb-4" key={a.id}><div className="flex flex-wrap items-center gap-4"><span className="rounded-2xl bg-rose p-3 text-danger"><ShieldAlert size={24}/></span><div className="min-w-0"><h2 className="font-semibold">SOS · {t('demo')}</h2><p className="text-sm text-subtle">{formatDate(a.date,locale,true)}</p></div><span className="chip ml-auto">{t(a.acknowledged?'acknowledged':'notSent')}</span></div><p className="mt-4 text-sm text-subtle">{t('notSent')} · {t('noTransmission')}</p>{profile?.role==='doctor'&&!a.acknowledged&&<button className="btn-secondary mt-4" onClick={()=>mutate(old=>({...old,alerts:old.alerts.map(v=>v.id===a.id?{...v,acknowledged:true}:v)}),'ack')}><CheckCheck size={17}/>{t('ack')}</button>}</article>):<EmptyState/>}</div>;}
