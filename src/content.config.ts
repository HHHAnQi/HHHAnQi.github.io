import {defineCollection,z} from 'astro:content';
import {glob} from 'astro/loaders';
const common=z.object({title:z.string(),summary:z.string(),draft:z.boolean().default(true)});
const projects=defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/projects'}),schema:common.extend({tags:z.array(z.string()).default([]),repository:z.string().url().optional()})});
const research=defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/research'}),schema:common.extend({venue:z.string().optional(),year:z.number().int().optional(),url:z.string().url().optional()})});
const notes=defineCollection({loader:glob({pattern:'**/*.md',base:'./src/content/notes'}),schema:common.extend({date:z.coerce.date().optional()})});
export const collections={projects,research,notes};