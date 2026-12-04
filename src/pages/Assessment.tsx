import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CircleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { SYMPTOMS } from '@/constants/health';
import { useLanguage } from '@/hooks/useLanguage';
import { useDemoData } from '@/hooks/useDemoData';
import { useDemoProfile } from '@/hooks/useDemoProfile';
import { useDemoMutation } from '@/hooks/useDemoMutation';
import { localDate } from '@/lib/format';
import PageHeading from '@/components/features/PageHeading';
import AssessmentHistory from '@/components/features/AssessmentHistory';
import FormError from '@/components/forms/FormError';
const schema=z.object({answers:z.record(z.enum(['absent','mild','moderate','severe'])),note:z.string().max(600)});
type Values=z.infer<typeof schema>;
export default function Assessment(){const {t}=useLanguage();const {data}=useDemoData();const {profile}=useDemoProfile();const mutate=useDemoMutation();const [summary,setSummary]=useState<string[]>([]);const form=useForm<Values>({resolver:zodResolver(schema),defaultValues:{answers:Object.fromEntries(Object.keys(SYMPTOMS).map(key=>[key,'absent'])),note:''}});const done=data.assessments.some(a=>localDateFrom(a.date)===localDate());const submit=(values:Values)=>{if(done){toast.info(t('alreadyToday'));return;}const previous=data.assessments[0];const severity=['absent','mild','moderate','severe'];const worsened=Object.keys(values.answers).filter(key=>previous&&severity.indexOf(values.answers[key])>severity.indexOf(previous.answers[key]));const entry={id:crypto.randomUUID(),date:new Date().toISOString(),answers:{...values.answers,note:values.note}};if(mutate(old=>({...old,assessments:[entry,...old.assessments]}),'assessment'))setSummary(worsened);};return <div className="reveal"><PageHeading title={t('assessment')} description={t('sameDay')}/><div className="mb-5 flex gap-3 rounded-2xl border border-danger/20 bg-rose p-5 text-sm leading-relaxed text-danger"><CircleAlert size={22} className="shrink-0"/>{t('urgentAdvice')}</div><p className="mb-6 text-sm text-subtle">{t('protocol')}</p>{profile?.role==='mother'&&!done?<form onSubmit={form.handleSubmit(submit)} className="card"><div className="grid gap-x-6 gap-y-5 xl:grid-cols-2">{Object.keys(SYMPTOMS).map(key=><div key={key}><label className="label" htmlFor={`symptom-${key}`}>{t(key)}</label><select id={`symptom-${key}`} className="field" {...form.register(`answers.${key}`)}>{['absent','mild','moderate','severe'].map(v=><option value={v} key={v}>{t(v)}</option>)}</select></div>)}</div><label className="label mt-6" htmlFor="assessmentNote">{t('note')}</label><textarea id="assessmentNote" maxLength={600} rows={3} className="field" {...form.register('note')}/><FormError visible={!!form.formState.errors.note}/><button className="btn-primary mt-5" type="submit">{t('submit')}</button></form>:<div className="card"><h2 className="font-semibold">{t(done?'assessmentSummary':'review')}</h2><p className="mt-3 text-sm text-subtle">{t(done?'noDiagnosis':'notClinicalReview')}</p>{summary.length>0&&<p className="mt-3 text-sm">{t('worsened')}: {summary.map(key=>t(key)).join(' · ')}. {t('urgentAdvice')}</p>}</div>}<AssessmentHistory/></div>;}
function localDateFrom(value:string){const d=new Date(value);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
