import { Navigate,Outlet } from 'react-router-dom';
import { useDemoProfile } from '@/hooks/useDemoProfile';
import Sidebar from '@/components/layout/Sidebar';
import { useLanguage } from '@/hooks/useLanguage';
export default function DemoLayout(){const {profile}=useDemoProfile();const {t}=useLanguage();if(!profile)return <Navigate to="/login" replace/>;return <div className="container-wide grid gap-6 py-6 lg:grid-cols-[230px_minmax(0,1fr)]"><Sidebar/><main className="min-w-0 pb-16"><div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-primary/15 bg-muted px-4 py-3"><span className="chip !bg-white">{t('prototype')}</span><p className="text-xs text-subtle">{t('demoWorkspace')}</p></div><Outlet/></main></div>;}
