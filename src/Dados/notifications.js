// notifications.js

// Solicita permissão para notificações
export function requestNotificationPermission() {
  if (!("Notification" in window)) {
    console.error("Este navegador não suporta Notifications API.");
    return;
  }

  Notification.requestPermission().then(permission => {
    console.log("Permissão para notificações:", permission);
  });
}

// Envia notificação
export function sendNotification(title, options) {
  if (Notification.permission === "granted") {
    new Notification(title, options);
  } else {
    console.warn("Permissão para notificações não concedida.");
  }
}
