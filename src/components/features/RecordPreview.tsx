import { useState,useEffect } from 'react';
import { toast } from 'sonner';
import { getFile } from '@/lib/storage';
import { useLanguage } from '@/hooks/useLanguage';
import Modal from '@/components/features/Modal';
import type { MedicalRecord } from '@/types';
interface Props {record:MedicalRecord;onClose:()=>void;}
export default function RecordPreview({record,onClose}:Props){const {t}=useLanguage();const [url,setUrl]=useState('');const [type,setType]=useState('');const [missing,setMissing]=useState(false);useEffect(()=>{let active=true;let objectUrl='';getFile(record.id).then(file=>{if(!active)return;if(!file){setMissing(true);return;}objectUrl=URL.createObjectURL(file);setType(file.type);setUrl(objectUrl);}).catch(()=>{if(active){setMissing(true);toast.error(t('fileMissing'));}});return()=>{active=false;if(objectUrl)URL.revokeObjectURL(objectUrl);};},[record.id]);return <Modal title={record.name} onClose={onClose} wide><p className="mb-4 text-sm text-subtle">{t('original')} · {t('demo')}</p>{missing?<p role="alert">{t('fileMissing')}</p>:!url?<p aria-busy="true">{t('preparing')}</p>:type==='application/pdf'?<iframe className="h-[60vh] w-full rounded-xl border border-border" src={url} title={record.name}/>:<img src={url} className="mx-auto max-h-[65vh] object-contain" alt={record.name}/>}</Modal>;}
