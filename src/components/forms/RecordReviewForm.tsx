import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDemoProfile } from '@/hooks/useDemoProfile';
import { useLanguage } from '@/hooks/useLanguage';
import { useDemoMutation } from '@/hooks/useDemoMutation';
import FormError from '@/components/forms/FormError';
import type { MedicalRecord } from '@/types';
const schema=z.object({note:z.string().trim().min(1).max(600)});
interface Props {record:MedicalRecord;onSaved:()=>void;}
export default function RecordReviewForm({record,onSaved}:Props){const {t}=useLanguage();const {profile}=useDemoProfile();const mutate=useDemoMutation();const form=useForm<z.infer<typeof schema>>({resolver:zodResolver(schema),defaultValues:{note:record.doctorNote}});return <form onSubmit={form.handleSubmit(v=>{if(profile?.role!=='doctor')return;if(mutate(old=>({...old,records:old.records.map(r=>r.id===record.id?{...r,reviewed:true,doctorNote:v.note,reviewer:profile.name,reviewedAt:new Date().toISOString()}:r)}),'review'))onSaved();})}><p className="mb-4 text-sm text-subtle">{t('notClinicalReview')} · {t('original')}</p><label htmlFor="doctorNote" className="label">{t('reviewNote')}</label><textarea id="doctorNote" className="field" rows={6} maxLength={600} {...form.register('note')}/><FormError visible={!!form.formState.errors.note}/><button className="btn-primary mt-5" type="submit">{t('review')}</button></form>;}
