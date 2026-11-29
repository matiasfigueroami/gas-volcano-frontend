export function validarEmail(email) {
  return /^[^\s@]+@gmail\.com$/.test(email);
}

export function validarRut(rut) {
  return /^[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-[0-9kK]$/.test(rut);
}

export function validarTelefono(telefono) {
  return /^9[0-9]{8}$/.test(telefono.replaceAll(' ', ''));
}

export function validarPassword(password) {
  return password.length >= 4;
}
