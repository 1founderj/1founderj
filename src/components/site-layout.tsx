import {Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {ArrowUpRight,Menu,X} from 'lucide-react';
import {site,whatsappUrl} from '@/lib/site';
export function Brand(){return <span className="brand">founder<span className="brand-symbol">↗</span><br/>journey<span className="brand-dot">.</span></span>}
export function Header(){
 const [open,setOpen]=useState(false);
 useEffect(()=>{const listener=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false)};window.addEventListener('keydown',listener);return()=>window.removeEventListener('keydown',listener)},[]);
 return <header className="header"><Link to="/" aria-label="Founder Journey, inicio"><Brand/></Link><nav aria-label="Navegación principal" className={open?'navigation is-open':'navigation'}><Link to="/" hash="servicios" onClick={()=>setOpen(false)}>Services</Link><Link to="/" hash="proyectos" onClick={()=>setOpen(false)}>Work</Link><Link to="/" hash="nosotros" onClick={()=>setOpen(false)}>About</Link><Link to="/" hash="contacto" onClick={()=>setOpen(false)}>Contact</Link></nav><Link to="/" hash="contacto" className="header-cta">Let’s talk <ArrowUpRight size={17}/></Link><button className="menu-toggle" aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></header>
}
export function Footer(){const wa=whatsappUrl(site.whatsapp);return <footer className="footer"><div className="footer-top"><div><Link to="/" aria-label="Founder Journey, inicio"><Brand/></Link><p>Digital Growth Studio</p></div><h2>Construimos sistemas<br/>que crean libertad.</h2><div className="footer-nav"><Link to="/" hash="servicios">Servicios</Link><Link to="/" hash="proyectos">Proyectos</Link><Link to="/" hash="nosotros">Nosotros</Link><Link to="/" hash="contacto">Contacto ↗</Link>{wa&&<a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}{site.email&&<a href={`mailto:${site.email}`}>{site.email}</a>}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Founder Journey</span><span>Arequipa, Perú · Con visión global</span><span>Building systems that create freedom.</span></div></footer>}
