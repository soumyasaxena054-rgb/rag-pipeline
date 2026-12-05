import { log } from "node:console"
import { buildContext } from "./buildContext"
import { createEmbedding } from "./createEmbedding"
import { generateReponse } from "./generateAnswer"
import { retrieveRelevantChunks } from "./retrieveRelevantChunks"
import { retrieveBM25chunks } from "./retrieveBM25chunks"

const query = "Chana masala"

const embedding = await createEmbedding(query)

// console.log(embedding.embeddings)

//Dense search
const Denseresult = await retrieveRelevantChunks(embedding[0])

// console.log(result.points)

//Sparse search - BM25

const BM25Result = await retrieveBM25chunks(query)

// const context = buildContext(result.points)

// // console.log(context)

// const response = await generateReponse(context, query)

// console.log(response);
