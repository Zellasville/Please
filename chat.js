export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ reply: "Method Not Allowed" });
    }

    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ reply: "اكتب رسالة أول" });
    }

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: "You are Nevo AI, a friendly assistant." },
                    { role: "user", content: message }
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(500).json({
                reply: data.error?.message || "OpenAI error"
            });
        }

        return res.status(200).json({
            reply: data.choices?.[0]?.message?.content
        });

    } catch (error) {
        return res.status(500).json({ reply: "Server error" });
    }
}