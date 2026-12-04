import { useState,useCallback } from 'react';
import { Navigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Database,ShieldCheck,Radio,Trash2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useDemoData,EMPTY_DATA } from '@/hooks/useDemoData';
import { useDemoProfile } from '@/hooks/useDemoProfile';
import { clearFiles } from '@/lib/storage';
import { formatDate } from '@/lib/format';
import PageHeading from '@/components/features/PageHeading';
import MotionToggle from '@/components/features/MotionToggle';
import Modal from '@/components/features/Modal';
import EmptyState from '@/components/features/EmptyState';
export default function Settings(){const {t,locale}=useLanguage();const {profile}=useDemoProfile();const {data,update}=useDemoData();const [open,setOpen]=useState(false);const [busy,setBusy]=useState(false);const close=useCallback(()=>{if(!busy)setOpen(false);},[busy]);const clear=async()=>{setBusy(true);try{await clearFiles();update(EMPTY_DATA);toast.success(t('clearDone'));setOpen(false);}catch{toast.error(t('failed'));}finally{setBusy(false);}};if(profile?.role!=='admin')return <Navigate to="/demo" replace/>;return <div className="reveal"><PageHeading title={t('settings')} description={t('noSecureAuth')}/><div className="mb-6 grid gap-4 sm:grid-cols-2">{[{key:'private',text:'noSecureAuth',icon:Database},{key:'alerts',text:'protocol',icon:ShieldCheck},{key:'devices',text:'deviceLimit',icon:Radio},{key:'assistant',text:'aiUnavailable',icon:ShieldCheck}].map(({key,text,icon:Icon})=><section className="card" key={key}><Icon size={24} className="text-primary"/><h2 className="mt-4 font-semibold">{t(key)}</h2><p className="mt-3 text-sm leading-relaxed text-subtle">{t(text)}</p><span className="chip mt-4">{t('integration')}</span></section>)}</div><section className="card mb-6"><h2 className="font-semibold">{t('motion')}</h2><MotionToggle/><button className="btn-secondary mt-4 !text-danger" onClick={()=>setOpen(true)}><Trash2 size={17}/>{t('clearDemo')}</button></section><h2 className="mb-4 text-xl font-semibold">{t('audit')}</h2>{data.audit.length?<div className="card overflow-x-auto"><table className="data-table"><thead><tr><th>{t('date')}</th><th>{t('status')}</th></tr></thead><tbody>{data.audit.map(a=><tr key={a.id}><td>{formatDate(a.date,locale,true)}</td><td>{t(a.action)}</td></tr>)}</tbody></table></div>:<EmptyState/>}{open&&<Modal title={t('clearDemo')} onClose={close}><p>{t('clearConfirm')}</p><div className="mt-5 flex gap-3"><button disabled={busy} className="btn-primary" onClick={clear}>{t('delete')}</button><button disabled={busy} className="btn-secondary" onClick={close}>{t('cancel')}</button></div></Modal>}</div>;}
