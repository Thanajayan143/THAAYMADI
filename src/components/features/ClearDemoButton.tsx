import { useState,useCallback } from 'react';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';
import { useDemoData,EMPTY_DATA } from '@/hooks/useDemoData';
import { useLanguage } from '@/hooks/useLanguage';
import { clearFiles } from '@/lib/storage';
import Modal from '@/components/features/Modal';
export default function ClearDemoButton(){const {t}=useLanguage();const {update}=useDemoData();const [open,setOpen]=useState(false);const [busy,setBusy]=useState(false);const close=useCallback(()=>{if(!busy)setOpen(false);},[busy]);const clear=async()=>{setBusy(true);try{await clearFiles();update(EMPTY_DATA);setOpen(false);toast.success(t('clearDone'));}catch{toast.error(t('failed'));}finally{setBusy(false);}};return <><button className="btn-secondary !text-danger" onClick={()=>setOpen(true)}><Trash2 size={17}/>{t('clearDemo')}</button>{open&&<Modal title={t('clearDemo')} onClose={close}><p>{t('clearConfirm')}</p><div className="mt-5 flex flex-wrap gap-3"><button disabled={busy} className="btn-primary" onClick={clear}>{t('delete')}</button><button disabled={busy} className="btn-secondary" onClick={close}>{t('cancel')}</button></div></Modal>}</>;}
