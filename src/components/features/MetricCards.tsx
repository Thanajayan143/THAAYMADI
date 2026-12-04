import { HeartPulse,Thermometer,Droplets,Activity,Wind,Gauge } from 'lucide-react';
import { PARAMETERS } from '@/constants/health';
import { useDemoData } from '@/hooks/useDemoData';
import { useLanguage } from '@/hooks/useLanguage';
import { formatDate } from '@/lib/format';
const ICONS=[HeartPulse,Thermometer,Gauge,Droplets,Wind,Activity];
export default function MetricCards(){const {data}=useDemoData();const {t,locale}=useLanguage();return <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{PARAMETERS.map((p,i)=>{const reading=data.readings.filter(r=>r.parameter===p.key).sort((a,b)=>b.date.localeCompare(a.date))[0];const Icon=ICONS[i];return <section className="card feature-card" key={p.key}><div className="flex items-center justify-between gap-3"><h2 className="text-sm font-medium text-subtle">{t(p.key)}</h2><span className={`rounded-xl p-2 ${i%2?'bg-rose':'bg-aqua'}`}><Icon size={20} className="text-primary"/></span></div><p className="mt-3 text-3xl font-semibold text-primary">{reading?.value??'—'} <span className="text-xs font-normal text-subtle">{p.unit}</span></p><p className="mt-3 text-xs text-subtle">{reading?t('manual'):t('unavailable')}</p>{reading&&<p className="mt-1 text-xs text-subtle">{formatDate(reading.date,locale,true)}</p>}</section>;})}</div>;}
