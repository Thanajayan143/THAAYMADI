import { ShieldCheck,Database,UserRound,HeartHandshake } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import PageHeading from '@/components/features/PageHeading';
import SafetyNote from '@/components/features/SafetyNote';
export default function Privacy(){const {t}=useLanguage();return <main className="container-wide py-12"><PageHeading title={t('privacy')} description={t('prototype')}/><div className="mb-6 grid gap-6 lg:grid-cols-2">{[{key:'private',text:'localNotice',icon:Database},{key:'profile',text:'demoWorkspace',icon:UserRound},{key:'integration',text:'noSecureAuth',icon:ShieldCheck},{key:'sos',text:'sosNotice',icon:HeartHandshake}].map(({key,text,icon:Icon})=><section key={key} className="card"><Icon size={26} className="mb-4 text-primary"/><h2 className="text-xl font-semibold">{t(key)}</h2><p className="mt-4 text-base leading-relaxed text-subtle">{t(text)}</p></section>)}</div><SafetyNote/></main>;}
