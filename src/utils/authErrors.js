export function getAuthErrorMessage(error) {
  const code = error?.code;
  if (!code) {
    return "algo salio mal. intenta de nuevo. :c";
  }
  const messages = {
    "auth/invalid-credential":
      "no pudimos entrar. revisa que el correo y la clave sean correctos porfa.",
    "auth/wrong-password":
      "no pudimos entrar. revisa que el correo y la clave sean correctos :c.",
    "auth/user-not-found":
      "no pudimos entrar. revisa que el correo y la clave sean correctos.",
    "auth/invalid-email": "ese correo no tiene un formato valido jajaja.",
    "auth/user-disabled": "esta cuenta no esta disponible.",
    "auth/too-many-requests":
      "demasiados intentos. espera un momentico e intenta otra vez.",
    "auth/email-already-in-use":
      "ese correo ya tiene cuenta. prueba iniciar sesion porfa.",
    "auth/weak-password":
      "usa una clave un poco mas larga (al menos 6 caracteres :D).",
  };
  return messages[code] || "no se pudo completar. intenta de nuevo.";
}
