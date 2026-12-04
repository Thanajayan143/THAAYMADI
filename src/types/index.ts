export type Role = 'mother' | 'doctor' | 'admin';
export interface Profile { name:string; role:Role; week:number; }
export interface MedicalRecord { id:string; name:string; category:string; date:string; week:string; note:string; reviewed:boolean; doctorNote:string; created:string; reviewedAt?:string; reviewer?:string; }
export interface Reading { id:string; parameter:string; value:number|string; unit:string; date:string; source:'manual'; }
export interface Assessment { id:string; date:string; answers:Record<string,string>; }
export interface Appointment { id:string; date:string; time:string; note:string; status:string; }
export interface DemoAlert { id:string; date:string; acknowledged:boolean; }
export interface Contacts { phone:string; emergencyName:string; emergencyPhone:string; relationship:string; dueDate:string; consentExport:boolean; }
export interface AuditEntry { id:string; action:string; date:string; }
export interface DemoData { records:MedicalRecord[]; readings:Reading[]; assessments:Assessment[]; appointments:Appointment[]; alerts:DemoAlert[]; contacts:Contacts; checklist:Record<string,boolean>; audit:AuditEntry[]; }
