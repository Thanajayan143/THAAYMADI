import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
export default function NotFound(){const {t}=useLanguage();return <main className="container-wide py-24"><div className="card"><p className="text-6xl font-semibold text-primary">404</p><h1 className="mt-5 text-2xl font-semibold">{t('notFound')}</h1><Link to="/" className="btn-primary mt-7"><ArrowLeft size={18}/>{t('backHome')}</Link></div></main>;}
