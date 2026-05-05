export function getAuthErrorMessage(error) {
  const code = error?.code;
  if (!code) {
    return "Algo salio mal. Intenta de nuevo.";
  }
  const messages = {
    "auth/invalid-credential":
      "No pudimos entrar. Revisa que el correo y la clave sean correctos.",
    "auth/wrong-password":
      "No pudimos entrar. Revisa que el correo y la clave sean correctos.",
    "auth/user-not-found":
      "No pudimos entrar. Revisa que el correo y la clave sean correctos.",
    "auth/invalid-email": "Ese correo no tiene un formato valido.",
    "auth/user-disabled": "Esta cuenta no esta disponible.",
    "auth/too-many-requests": "Demasiados intentos. Espera un momento e intenta otra vez.",
    "auth/email-already-in-use": "Ese correo ya tiene cuenta. Prueba iniciar sesion.",
    "auth/weak-password": "Usa una clave un poco mas larga (al menos 6 caracteres).",
  };
  return messages[code] || "No se pudo completar. Intenta de nuevo.";
}
