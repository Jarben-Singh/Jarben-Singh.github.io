// Formulario de contacto de la portada (components/ContactForm.astro).
//
// GitHub Pages solo sirve archivos estáticos: los mensajes se envían a
// Web3Forms (https://web3forms.com), que los reenvía al correo con el que se
// pidió la clave. La clave de acceso es pública por diseño (va en el HTML) y
// solo sirve para enviar a ese correo; no da acceso a los mensajes.
//
// Mientras la clave sea '[PENDIENTE]', el botón abre la app de correo del
// visitante con el mensaje ya escrito (mailto a profile.email).
export const contactForm = {
  web3formsKey: '309ed0a7-0a66-4214-be2a-11df6bbc3030',
  endpoint: 'https://api.web3forms.com/submit',
  /** Nombre del remitente que aparece en el correo que te llega. */
  fromName: 'Portafolio jarben-singh.github.io',
};
