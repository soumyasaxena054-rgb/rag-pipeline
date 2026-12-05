import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config"

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

const collections = await client.getCollections();


const exists = collections.collections.some(
    (collection) => collection.name === "vegan"
);

if (!exists) {
    await client.createCollection("vegan", {
        vectors: { size: 768, distance: "Cosine" },
    });
}

export async function storeInQdrantDB(filePath, embedding, chunks) {
    if (embedding.length !== chunks.length) {
        throw new Error("Chunks and embeddings count mismatch");
    }

    if (embedding.length === 0) {
        throw new Error("No embeddings found");
    }

    if (embedding.some(vector => vector.length !== 768)) {
        throw new Error("Embedding dimensions must be 768");
    }

    const points = chunks.map((chunk, idx) => ({
        id: idx + 1,
        vector: embedding[idx],
        payload: {
            text: chunk,
            filePath: filePath,
            paragraphIndex: idx

        }
    }))

    await client.upsert("vegan", {
        points: points,
        wait: true
    })

}
