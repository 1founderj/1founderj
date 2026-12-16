import {useState,type FormEvent} from 'react';
import {useMutation} from '@tanstack/react-query';
import {useServerFn} from '@tanstack/react-start';
import {ArrowUpRight} from 'lucide-react';
import {contactSchema} from '@/lib/contact';
import {submitContact} from '@/lib/contact.functions';
import {services} from '@/lib/projects';
export function ContactForm(){
 const [error,setError]=useState('');
 const submit=useServerFn(submitContact);
 const mutation=useMutation({mutationFn:submit});
 async function handleSubmit(event:FormEvent<HTMLFormElement>){event.preventDefault();setError('');const form=event.currentTarget;const raw=Object.fromEntries(new FormData(form));const result=contactSchema.safeParse(raw);if(!result.success){setError(result.error.issues[0]?.message??'Revisa los campos.');return}try{const response=await mutation.mutateAsync({data:result.data});if(response.ok)form.reset();else setError(response.message)}catch{setError('No pudimos enviar tu mensaje. Inténtalo de nuevo.')}}
 return <form onSubmit={handleSubmit} className="contact-form"><div className="form-row"><label>Tu nombre<input name="name" autoComplete="name" required maxLength={100} placeholder="¿Cómo te llamas?"/></label><label>Empresa<input name="company" autoComplete="organization" maxLength={150} placeholder="Nombre de tu negocio"/></label></div><label>Correo electrónico<input name="email" type="email" autoComplete="email" required maxLength={255} placeholder="nombre@empresa.com"/></label><label>¿Qué tienes en mente?<select name="project_type" required defaultValue=""><option value="" disabled>Selecciona un tipo de proyecto</option>{services.map(s=><option key={s.name}>{s.name}</option>)}<option>Otro</option></select></label><label>Cuéntanos sobre tu proyecto<textarea name="message" required minLength={10} maxLength={2000} rows={3} placeholder="Tu negocio, tus desafíos y hacia dónde quieres ir…"/></label><div className="form-trap" aria-hidden="true"><label>No completar<input name="trap" tabIndex={-1} autoComplete="off"/></label></div><p className="form-privacy">Usaremos estos datos únicamente para atender tu consulta.</p><button className="button primary" disabled={mutation.isPending}>{mutation.isPending?'Enviando…':'Hablemos de tu proyecto'}<ArrowUpRight size={19}/></button><div role="status" aria-live="polite">{error||(!mutation.isPending&&mutation.data?.ok?mutation.data.message:'')}</div></form>
}
