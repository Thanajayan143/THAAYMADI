import { Cpu } from 'lucide-react';
import { DEVICE_COMPONENTS } from '@/constants/device';
import { LANGUAGES } from '@/constants/translations';
import { useLanguage } from '@/hooks/useLanguage';
export default function DeviceComponents(){const {t,language}=useLanguage();const index=Math.max(0,LANGUAGES.findIndex(l=>l.code===language));return <section className="mt-8"><h2 className="mb-4 text-xl font-semibold">{t('components')}</h2><div className="grid gap-4 sm:grid-cols-2">{DEVICE_COMPONENTS.map(c=><article key={c.name} className="card"><div className="flex items-center gap-3"><Cpu size={20} className="shrink-0 text-primary"/><h3 className="font-semibold">{c.name}</h3></div><p className="mt-4 text-base leading-relaxed text-subtle">{c.description[index]}</p><span className="chip mt-4">{t('prototype')} · {t('notConnected')}</span></article>)}</div></section>;}
