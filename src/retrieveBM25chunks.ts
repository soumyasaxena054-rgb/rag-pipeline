import { createChunks } from "./createChunks"
import { loadDocs } from "./loadDocs"
import { tokenize } from "./tokenize";

const filePath = "./src/docs/veganism.txt"

//We created an interface because we are using ts
interface Chunk {
    payload: {
        text: string;
        filePath: string;
        paragraphIndex: number;
    };
    tokens: string[];
}

const chunks: Chunk[] = []


export async function retrieveBM25chunks(query, TopKfromBM25) {
    //document loading
    const data = await loadDocs(filePath)


    //split the doc into paragraphs
    const paragraph = await createChunks(data)

    //create a chunk and also split the chunk into tokens
    for (const [index, text] of paragraph.entries()) {

        chunks.push({
            payload: {
                text,
                filePath,
                paragraphIndex: index + 1
            },
            tokens: tokenize(text)
        })


    }

    //tokenise the query
    const queryTokens = tokenize(query)


    const N = chunks.length;

    //calculating term weight to calculare the Document length normalization
    const termWeight = queryTokens.map((term) => {

        // calculated the document frequency - number of chunks containg the terms/token
        const df = chunks.filter(({ tokens }) => tokens.includes(term)).length

        //calculated IDF using n and df
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5))
        return ({
            term,
            idf
        })
    })
    // console.log(termWeight)

    //contants as per document length normlaisation
    const k1 = 1.2
    const b = 0.75

    //calculating average document length
    const avgdl = chunks.reduce((sum, chunk) => chunk.tokens.length + sum, 0) / chunks.length

    //calculating BM25 score here
    const scoredChunks = chunks.map(({ payload, tokens }) => {
        let score = 0
        for (const { term, idf } of termWeight) {
            // calculating term frequency
            const tf = tokens.filter((token) => token === term).length
            const d = tokens.length

            //calculating length normalisation
            const lengthNorm = 1 - b + (b * (d / avgdl))

            //finally calculating the score for BM25

            score += (idf * (tf * (k1 + 1))) / (tf + k1 * lengthNorm)
        }
        //returing payload and score
        return { payload, score }
    })

    //returing the non-zero top k relevant chunks with score
    return (scoredChunks.filter((({ score }) => score > 0)).sort((a, b) => b.score - a.score).slice(0, TopKfromBM25));




}
