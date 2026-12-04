import { useState,useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus,Unplug,ArrowRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useDemoProfile } from '@/hooks/useDemoProfile';
import { useDemoData } from '@/hooks/useDemoData';
import PageHeading from '@/components/features/PageHeading';
import DashboardBanner from '@/components/features/DashboardBanner';
import MetricCards from '@/components/features/MetricCards';
import PregnancyProgress from '@/components/features/PregnancyProgress';
import DashboardShortcuts from '@/components/features/DashboardShortcuts';
import SosControl from '@/components/features/SosControl';
import Modal from '@/components/features/Modal';
import ReadingForm from '@/components/forms/ReadingForm';
import SafetyNote from '@/components/features/SafetyNote';
export default function Dashboard(){const {t}=useLanguage();const {profile}=useDemoProfile();const {data}=useDemoData();const [adding,setAdding]=useState(false);const close=useCallback(()=>setAdding(false),[]);const mother=profile?.role==='mother';return <div className="reveal"><PageHeading title={`${t('hello')}, ${profile?.name}`} description={t(mother?'todayCare':'noRealPatients')} action={mother?<button className="btn-primary" onClick={()=>setAdding(true)}><Plus size={18}/>{t('addReading')}</button>:undefined}/><DashboardBanner compact={!mother}/><div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-white p-4"><span className="flex items-center gap-2 text-sm"><Unplug size={18} className="text-subtle"/>{t('notConnected')}</span><SosControl/></div>{data.alerts.some(a=>!a.acknowledged)&&<Link to="/demo/alerts" className="mb-6 flex min-h-14 items-center justify-between rounded-2xl bg-rose p-4 font-medium text-danger">{t('sos')} · {data.alerts.filter(a=>!a.acknowledged).length} · {t('notSent')}<ArrowRight size={18}/></Link>}{mother?<><MetricCards/><div className="mb-6 grid gap-5 xl:grid-cols-[.85fr_1.15fr]"><PregnancyProgress/><DashboardShortcuts/></div></>:<><div className="mb-6 grid gap-4 sm:grid-cols-3">{[{key:'patients',value:0},{key:'pending',value:data.records.filter(r=>!r.reviewed).length},{key:'alerts',value:data.alerts.filter(a=>!a.acknowledged).length}].map(p=><section className="card" key={p.key}><h2 className="text-sm text-subtle">{t(p.key)}</h2><p className="mt-3 text-4xl font-semibold text-primary">{p.value}</p><span className="mt-3 chip">{t('demo')}</span></section>)}</div><DashboardShortcuts/><div className="card my-6"><p className="text-sm text-subtle">{t('noSecureAuth')}</p><Link to="/demo/patients" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary">{t('demoPatient')}<ArrowRight size={18}/></Link></div></>}<SafetyNote/>{adding&&<Modal title={t('addReading')} onClose={close}><ReadingForm onSaved={close}/></Modal>}</div>;}
