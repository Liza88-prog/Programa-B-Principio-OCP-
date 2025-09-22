//El OCP dice: "el codigo debe estar abierto a la extension pero cerrado a la modificacion".

// Clase abstracta para notificaciones
class Notificacion {
  enviar(mensaje) {
    throw new Error("Metodo enviar() debe ser implementado");
  }
}

// Implementaciones (extension sin tocar la base)
class NotificacionEmail extends Notificacion {
  enviar(mensaje) {
    console.log(" Email enviado:", mensaje);
  }
}

class NotificacionSMS extends Notificacion {
  enviar(mensaje) {
    console.log(" SMS enviado:", mensaje);
  }
}

class NotificacionWhatsApp extends Notificacion {
  enviar(mensaje) {
    console.log(" WhatsApp enviado:", mensaje);
  }
}

// Uso
const notificaciones = [
  new NotificacionEmail(),
  new NotificacionSMS(),
  new NotificacionWhatsApp()
];

notificaciones.forEach(n => n.enviar("Hola estudiante!"));


//Si mas adelante queremos agregar Telegram, simplemente creamos otra clase NotificacionTelegram y listo.
//No se necesita modificar las demas clases asi cumplimos con OCP.