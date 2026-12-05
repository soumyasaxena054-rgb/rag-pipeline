
import { createChunks } from "./createChunks"
import { createEmbedding } from "./createEmbedding"
import { loadDocs } from "./loadDocs"
import { storeInQdrantDB } from "./storeInQdrantDB"


const filePath = "./src/docs/veganism.txt"

//document loading
const data = await loadDocs(filePath)
// console.log(data)

//chunking
const chunks = await createChunks(data)
// console.log(chunks)

//create chunks embeddings
const embedding = await createEmbedding(chunks)
// console.log(embedding)

//store in QdrantDB
// await storeInQdrantDB(filePath, embedding.embeddings, chunks)

