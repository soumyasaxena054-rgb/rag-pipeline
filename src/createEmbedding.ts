
import "dotenv/config"
import { Ollama } from "ollama";

const ollama = new Ollama({
    host: "http://127.0.0.1:11434"
});
export async function createEmbedding(chunks) {

    const embedding = await ollama.embed({
        model: "embeddinggemma",
        input: chunks,
    });
    return embedding

}
