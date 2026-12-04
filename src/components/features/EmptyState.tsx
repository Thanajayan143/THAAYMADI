import { FolderHeart } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
interface Props { description?:string; }
export default function EmptyState({description}:Props){const {t}=useLanguage();return <div className="rounded-3xl border border-dashed border-border bg-white/60 px-6 py-12 text-center"><span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose text-primary"><FolderHeart size={28} strokeWidth={1.5}/></span><h2 className="text-lg font-semibold">{t('empty')}</h2><p className="mx-auto mt-2 max-w-md text-sm text-subtle">{description??t('emptyDesc')}</p></div>;}
