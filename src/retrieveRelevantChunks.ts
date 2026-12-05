import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config"

const queryText = "vegan food";

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

export async function retrieveRelevantChunks(embedding: number[][]) {
    const results = await client.query("vegan", {
        query: embedding,
        with_payload: true,
        limit: 3,
    });
    return results
}

