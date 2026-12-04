export interface ReportOptions {mode:'complete'|'range';from:string;to:string;records:boolean;readings:boolean;assessments:boolean;alerts:boolean;notes:boolean;}
export interface ReportSection {title:string;columns?:string[];rows?:string[][];paragraphs?:string[];}
export interface ReportIdentity {name:string;week:string;dueDate:string;phone:string;emergency:string;generated:string;reference:string;period:string;}
