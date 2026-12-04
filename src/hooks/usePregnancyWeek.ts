import { useDemoProfile } from '@/hooks/useDemoProfile';
import { useDemoData } from '@/hooks/useDemoData';
export function usePregnancyWeek(){const {profile}=useDemoProfile();const {data}=useDemoData();if(profile?.role!=='mother')return null;if(!data.contacts.dueDate)return profile.week;const due=new Date(`${data.contacts.dueDate}T12:00:00`);const days=Math.ceil((due.getTime()-Date.now())/86400000);return Math.max(1,Math.min(40,Math.floor((280-days)/7)));}
