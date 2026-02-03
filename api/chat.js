// Временное хранилище сообщений в оперативной памяти
// Важно: в Serverless-функциях память очищается при простое. 
// Для вечного хранения нужно подключать БД (например, Vercel KV).
let messages = [];

export default function handler(req, res) {
    // Настройка CORS, чтобы Roblox мог отправлять запросы
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Ответ на предварительный запрос браузера/инжектора
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    // ПОЛУЧЕНИЕ СООБЩЕНИЙ
    if (req.method === 'GET') {
        return res.status(200).json(messages);
    }

    // ОТПРАВКА СООБЩЕНИЯ
    if (req.method === 'POST') {
        const { user, text } = req.body;

        if (!user || !text) {
            return res.status(400).json({ error: "Invalid data" });
        }

        const newMessage = {
            user: String(user).substring(0, 20),
            text: String(text).substring(0, 190),
            time: new Date().toLocaleTimeString()
        };

        messages.push(newMessage);

        // Храним только последние 30 сообщений
        if (messages.length > 30) {
            messages.shift();
        }

        return res.status(200).json({ status: "success" });
    }

    return res.status(405).json({ error: "Method not allowed" });
}
