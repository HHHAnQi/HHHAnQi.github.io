export const sections = [{key:'work',label:'Work',title:'Selected work'},{key:'research',label:'Research',title:'Research & notes'},{key:'lab',label:'Lab',title:'Creative lab'},{key:'about',label:'About',title:'Beyond the work'}] as const;
export type Section = typeof sections[number]['key'];
