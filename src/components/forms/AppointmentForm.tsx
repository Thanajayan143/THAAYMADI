import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { appointmentSchema } from '@/lib/validations';
import { localDate } from '@/lib/format';
import { useLanguage } from '@/hooks/useLanguage';
import { useDemoMutation } from '@/hooks/useDemoMutation';
import FormError from '@/components/forms/FormError';
interface Props {onSaved:()=>void;}
export default function AppointmentForm({onSaved}:Props){const {t}=useLanguage();const mutate=useDemoMutation();const form=useForm<z.infer<typeof appointmentSchema>>({resolver:zodResolver(appointmentSchema),defaultValues:{date:localDate(),time:'10:00',note:''}});return <form onSubmit={form.handleSubmit(v=>{if(mutate(old=>({...old,appointments:[{date:v.date,time:v.time,note:v.note,id:crypto.randomUUID(),status:'requestLocal'},...old.appointments]}),'book'))onSaved();})} className="space-y-5"><p className="rounded-xl bg-muted p-4 text-sm text-subtle">{t('requestLocal')}</p><div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="appointmentDate">{t('date')}</label><input id="appointmentDate" type="date" min={localDate()} className="field" {...form.register('date')}/><FormError visible={!!form.formState.errors.date}/></div><div><label className="label" htmlFor="appointmentTime">{t('time')}</label><input id="appointmentTime" type="time" className="field" {...form.register('time')}/><FormError visible={!!form.formState.errors.time}/></div></div><div><label className="label" htmlFor="appointmentNote">{t('note')}</label><textarea id="appointmentNote" rows={3} maxLength={300} className="field" {...form.register('note')}/><FormError visible={!!form.formState.errors.note}/></div><button className="btn-primary" type="submit">{t('book')}</button></form>;}
