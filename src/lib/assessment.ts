import type { Assessment } from '@/types';
const LEVELS=['absent','mild','moderate','severe'];
export function compareAssessments(current?:Assessment,previous?:Assessment){if(!current||!previous)return {recurring:[],worsened:[]};const keys=Object.keys(current.answers).filter(key=>key!=='note');return {recurring:keys.filter(key=>current.answers[key]!=='absent'&&previous.answers[key]&&previous.answers[key]!=='absent'),worsened:keys.filter(key=>LEVELS.indexOf(current.answers[key])>LEVELS.indexOf(previous.answers[key]))};}
