// Referencia única para la tienda, contacto y el valor inicial del servidor.
export const businessPhone = '528333408506'
let phone = businessPhone

export function setPhone(number) {
  if (/^\d{10,15}$/.test(number)) phone = number
}

export const whatsapp = () => 'https://wa.me/' + phone
export const phoneLabel = businessPhone.replace(/^(52)(\d{3})(\d{3})(\d{4})$/, '+$1 $2 $3 $4')
