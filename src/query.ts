import { log } from "node:console"
import { buildContext } from "./buildContext"
import { createEmbedding } from "./createEmbedding"
import { generateReponse } from "./generateAnswer"
import { retrieveRelevantChunks } from "./retrieveRelevantChunks"

const query = "vegan pregnancy"

const embedding = await createEmbedding(query)

// console.log(embedding.embeddings)

const result = await retrieveRelevantChunks(embedding[0])

// console.log(result.points)

const context = buildContext(result.points)

// console.log(context)

const response = await generateReponse(context, query)

console.log(response);
