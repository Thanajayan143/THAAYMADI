import { useCallback } from 'react';
import { toast } from 'sonner';
import { useDemoData } from '@/hooks/useDemoData';
import { useLanguage } from '@/hooks/useLanguage';
import type { DemoData } from '@/types';
export function useDemoMutation(){const {update}=useDemoData();const {t}=useLanguage();return useCallback((change:Partial<DemoData>|((old:DemoData)=>DemoData),action:string)=>{try{update(change,action);toast.success(t('saved'));return true;}catch{toast.error(t('failed'));return false;}},[update,t]);}
