import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact';
export const submitContact = createServerFn({method:'POST'})
 .inputValidator((input:unknown)=>contactSchema.parse(input))
 .handler(async ({data})=>{
  if(data.trap) return {ok:false,message:'No se pudo enviar. Revisa los campos e inténtalo de nuevo.'};
  const {supabaseAdmin} = await import('@/integrations/supabase/client.server');
  const id=crypto.randomUUID();
  const {trap: _trap,...entry}=data;
  const {error}=await supabaseAdmin.from('contact_submissions').insert({id,...entry});
  if(error) return {ok:false,message:'No pudimos guardar tu mensaje. Inténtalo de nuevo.'};
  const {notifyOwner}=await import('@lovable.dev/email-js');
  const result=await notifyOwner({subject:'Founder Journey · Nueva consulta',text:`Nombre: ${data.name}\nEmpresa: ${data.company}\nCorreo: ${data.email}\nProyecto: ${data.project_type}\n\n${data.message}`,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`contact-${id}`});
  console.log('owner notification',JSON.stringify(result));
  return {ok:true,message:'Gracias. Tu mensaje ha quedado registrado en Founder Journey.'};
 });
