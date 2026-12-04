import banner from '@/assets/dashboard-banner.png';
import { useLanguage } from '@/hooks/useLanguage';
interface Props {compact?:boolean;}
export default function DashboardBanner({compact=false}:Props){const {t}=useLanguage();return <figure className="reveal stagger-1 mb-6 overflow-hidden rounded-3xl border border-border bg-rose/40 shadow-soft"><img src={banner} alt="தாய்மடி — பயனர் வழங்கிய கர்ப்பகால பராமரிப்பு விளக்கப்படம்" className={`mx-auto w-full object-contain ${compact?'max-h-48':'max-h-[330px]'}`}/><figcaption className="border-t border-border/50 bg-white/90 px-4 py-2 text-center text-[11px] text-subtle">{t('illustration')}</figcaption></figure>;}
