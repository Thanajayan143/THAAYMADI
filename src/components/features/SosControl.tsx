import { useState,useCallback } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useDemoMutation } from '@/hooks/useDemoMutation';
import { useLanguage } from '@/hooks/useLanguage';
import Modal from '@/components/features/Modal';
export default function SosControl(){const {t}=useLanguage();const mutate=useDemoMutation();const [open,setOpen]=useState(false);const close=useCallback(()=>setOpen(false),[]);return <><button className="btn-secondary !border-danger/30 !text-danger" onClick={()=>setOpen(true)}><ShieldAlert size={18}/>SOS · {t('sos')}</button>{open&&<Modal title={t('sos')} onClose={close}><p className="rounded-2xl bg-rose p-4 leading-relaxed text-danger">{t('sosNotice')}</p><div className="mt-6 flex flex-wrap gap-3"><button className="btn-primary" onClick={()=>{if(mutate(old=>({...old,alerts:[{id:crypto.randomUUID(),date:new Date().toISOString(),acknowledged:false},...old.alerts]}),'createSos'))close();}}>{t('createSos')}</button><button className="btn-secondary" onClick={close}>{t('cancel')}</button></div></Modal>}</>;}
