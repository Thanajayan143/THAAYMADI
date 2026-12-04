import { useState,useCallback } from 'react';
import { CalendarDays,Plus } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useDemoData } from '@/hooks/useDemoData';
import { useDemoMutation } from '@/hooks/useDemoMutation';
import { formatDate } from '@/lib/format';
import PageHeading from '@/components/features/PageHeading';
import EmptyState from '@/components/features/EmptyState';
import Modal from '@/components/features/Modal';
import AppointmentForm from '@/components/forms/AppointmentForm';
export default function Appointments(){const {t,locale}=useLanguage();const {data}=useDemoData();const mutate=useDemoMutation();const [open,setOpen]=useState(false);const [deleting,setDeleting]=useState('');const close=useCallback(()=>{setOpen(false);setDeleting('');},[]);return <div className="reveal"><PageHeading title={t('appointments')} description={t('requestLocal')} action={<button className="btn-primary" onClick={()=>setOpen(true)}><Plus size={17}/>{t('book')}</button>}/>{data.appointments.length?<div className="grid gap-5 xl:grid-cols-2">{[...data.appointments].sort((a,b)=>a.date.localeCompare(b.date)).map(a=><article className="card" key={a.id}><div className="flex items-center gap-4"><span className="rounded-2xl bg-lavender p-3 text-primary"><CalendarDays size={25}/></span><div><h2 className="font-semibold">{formatDate(a.date,locale)} · {a.time}</h2><span className="chip mt-2">{t('notSent')}</span></div></div><p className="mt-4 break-words text-sm">{a.note}</p><p className="mt-3 text-xs text-subtle">{t('requestLocal')}</p><button className="btn-secondary mt-5" onClick={()=>setDeleting(a.id)}>{t('cancel')}</button></article>)}</div>:<EmptyState/>}{open&&<Modal title={t('book')} onClose={close}><AppointmentForm onSaved={close}/></Modal>}{deleting&&<Modal title={t('cancel')} onClose={close}><p>{t('deleteConfirm')}</p><div className="mt-5 flex gap-3"><button className="btn-primary" onClick={()=>{if(mutate(old=>({...old,appointments:old.appointments.filter(a=>a.id!==deleting)}),'cancel'))close();}}>{t('delete')}</button><button className="btn-secondary" onClick={close}>{t('close')}</button></div></Modal>}</div>;}
