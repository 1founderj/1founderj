import {describe,it,expect} from 'vitest';
import {contactSchema} from '@/lib/contact';
import {whatsappUrl} from '@/lib/site';
const valid={name:'Ana',company:'Hotel',email:'ana@example.com',project_type:'Diseño y desarrollo web',message:'Queremos mejorar nuestra presencia digital.',trap:''};
describe('Contact rules',()=>{
 it('accepts a complete valid inquiry',()=>expect(contactSchema.safeParse(valid).success).toBe(true));
 it('requires a name',()=>expect(contactSchema.safeParse({...valid,name:' '}).success).toBe(false));
 it('rejects an invalid email',()=>expect(contactSchema.safeParse({...valid,email:'not-email'}).success).toBe(false));
 it('requires a meaningful message',()=>expect(contactSchema.safeParse({...valid,message:'hola'}).success).toBe(false));
 it('limits message length',()=>expect(contactSchema.safeParse({...valid,message:'x'.repeat(2001)}).success).toBe(false));
 it('rejects unsupported project types',()=>expect(contactSchema.safeParse({...valid,project_type:'invalid'}).success).toBe(false));
 it('never creates a WhatsApp link from literal placeholders',()=>expect(whatsappUrl('[tu número]')).toBeNull());
});
