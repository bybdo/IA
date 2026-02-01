const miApiKey = "TU_API_KEY_AQUI"; // <--- TU CLAVE AQUÍ

async function llamarIA(pregunta) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${miApiKey}`;
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: pregunta }] }] })
    });
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

document.getElementById('comando').addEventListener('keydown', async (e) => {
    if (e.key === 'Enter') {
        const input = e.target;
        const valor = input.value;
        if (!valor) return;

        const hist = document.getElementById('historial');
        hist.innerHTML += `<div class="user-msg">> ${valor}</div>`;
        input.value = "";

        const msgPensando = document.createElement('div');
        msgPensando.textContent = "IA está pensando...";
        hist.appendChild(msgPensando);

        try {
            const respuesta = await llamarIA(valor);
            msgPensando.remove();
            hist.innerHTML += `<div class="ia-msg">IA: ${respuesta}</div>`;
        } catch (err) {
            msgPensando.textContent = "Error de conexión.";
        }
        hist.scrollTop = hist.scrollHeight;
    }
});