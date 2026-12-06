import { log } from "node:console"
import { buildContext } from "./buildContext"
import { createEmbedding } from "./createEmbedding"
import { generateReponse } from "./generateAnswer"
import { retrieveRelevantChunks } from "./retrieveRelevantChunks"
import { retrieveBM25chunks } from "./retrieveBM25chunks"
import { rrf } from "./rrf"

const query = "Vegan zinc sources include:"

const embedding = await createEmbedding(query)

// console.log("Embedding length:", embedding.embeddings)

//Dense search
const Denseresult = await retrieveRelevantChunks(embedding.embeddings[0])

//  console.log(Denseresult.points)

const TopKfromBM25 = 3
const TopKfromrrf = 4

//Sparse search - BM25
const BM25Result = await retrieveBM25chunks(query, TopKfromBM25)

//identifying relevant top k chunks using rrf function
const relevantChunks = rrf([Denseresult.points, BM25Result], TopKfromrrf)

//building context using the resultant relevant chunks
const context = buildContext(relevantChunks)

//generatin reponse using the ollama
const response = await generateReponse(context, query)

console.log(response);
