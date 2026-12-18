export const sections = [{key:'work',label:'Work',title:'Selected work'},{key:'research',label:'Research',title:'Research'},{key:'lab',label:'Lab',title:'Creative lab'}] as const;
export type Section = typeof sections[number]['key'] | 'about';
