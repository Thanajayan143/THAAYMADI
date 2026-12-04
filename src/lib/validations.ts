import { z } from 'zod';
export const readingSchema=z.object({parameter:z.string().min(1),value:z.string().trim().min(1).max(20),date:z.string().min(1)}).superRefine((data,ctx)=>{const valid=data.parameter==='bp'?/^\d{2,3}\/\d{2,3}$/.test(data.value):Number.isFinite(Number(data.value))&&Number(data.value)>0;if(!valid)ctx.addIssue({code:'custom',path:['value'],message:'required'});});
export const recordSchema=z.object({category:z.string().min(1),date:z.string().min(1),week:z.string().refine(v=>!v||(Number(v)>=1&&Number(v)<=40),'required'),note:z.string().max(600)});
export const appointmentSchema=z.object({date:z.string().min(1),time:z.string().min(1),note:z.string().trim().min(1).max(300)});
export const profileSchema=z.object({name:z.string().trim().min(1).max(80),week:z.coerce.number().min(1).max(40),phone:z.string().max(30),emergencyName:z.string().max(80),emergencyPhone:z.string().max(30),relationship:z.string().max(50),dueDate:z.string(),consentExport:z.boolean()});
