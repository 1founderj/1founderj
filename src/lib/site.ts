export const site = {
 name: 'Founder Journey',
 url: 'https://id-preview--625175fe-4366-4c2e-84cf-e9ad73eeddbd.lovable.app',
 // Set real, authorized public contact details before enabling these links.
 whatsapp: '',
 email: '',
 socials: [] as {name:string; url:string}[],
};
export function whatsappUrl(number: string) {
 if (!/^\+?[1-9]\d{7,14}$/.test(number)) return null;
 return `https://wa.me/${number.replace('+','')}?text=${encodeURIComponent('Hola Founder Journey, me gustaría conversar sobre mi proyecto.')}`;
}
export function metadata(title: string, description: string, path: string, image?: string) {
 return {meta:[{title},{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},...(image ? [{property:'og:image',content:image},{name:'twitter:image',content:image}] : [])],links:[{rel:'canonical',href:site.url+path}]};
}
