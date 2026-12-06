import { Ollama } from "ollama";

const ollama = new Ollama({
    host: "http://127.0.0.1:11434"
});

export async function generateReponse(context, query) {

    const response = await ollama.chat({
        model: "llama3.2:3b",
        messages: [
            {
                role: "system",
                content: `you are a helpful assistant.
                Answer using only with provided context also provide the source and the para numbers   in the answer also.
                If you dont know the answer politely deny the request and donot sugguest any general answer`
            },
            {
                role: "user",
                content: `context- ${context}  Questions: ${query}`

            }
        ],
        options: {
            temperature: 0.2
        }
    })
    return response.message.content;

}
