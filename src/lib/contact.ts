import { z } from 'zod';
export const contactSchema = z.object({
 name:z.string().trim().min(1,'Escribe tu nombre.').max(100,'Usa hasta 100 caracteres.'),
 company:z.string().trim().max(150,'Usa hasta 150 caracteres.'),
 email:z.string().trim().email('Escribe un correo válido.').max(255),
 project_type:z.enum(['Estrategia y marketing','Diseño y desarrollo web','SEO y crecimiento orgánico','Software y soluciones digitales','IA y automatización','Otro']),
 message:z.string().trim().min(10,'Cuéntanos un poco más (mínimo 10 caracteres).').max(2000,'Usa hasta 2000 caracteres.'),
 trap:z.string().max(200).default(''),
});
