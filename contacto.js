import { whatsapp, phoneLabel } from './contact-channel.js'

const link = document.querySelector('#contactWhatsApp')
const url = new URL(whatsapp())
url.searchParams.set('text', 'Hola, IMPRETAM. Quiero consultar un proyecto de impresión 3D.')
link.href = url.href
link.hidden = false
document.querySelector('#phoneLabel').textContent = phoneLabel
