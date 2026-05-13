import "dotenv/config";

export const getGeminiResponse = async (messages) => {

    const formattedMessages = Array.isArray(messages)
        ? messages
            .filter(m => m.role === "user" || m.role === "assistant")
            .map(m => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.content }]
            }))
        : [{ role: "user", parts: [{ text: messages }] }];

    console.log("Sending to Gemini:", JSON.stringify(formattedMessages, null, 2));

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, // ✅ fixed
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ contents: formattedMessages })
            }
        );

        const data = await response.json();
        console.log("Gemini reply:", JSON.stringify(data, null, 2));

        if (data.error) {
            console.log("Gemini Error:", data.error.message);
            return "Sorry, Gemini API error: " + data.error.message;
        }

        return data.candidates[0].content.parts[0].text;

    } catch (err) {
        console.log("Fetch error:", err);
        return "Sorry, something went wrong.";
    }
};