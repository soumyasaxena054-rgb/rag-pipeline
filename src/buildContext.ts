export function buildContext(relaventChunks) {

    const context = relaventChunks.map((chunk, index) => {
        return (`context- ${index} content- ${chunk.payload.text} source- ${chunk.payload.filePath} paraNumber-${chunk.payload.paragraphIndex}`)
    }).join("\n")

    return context;
}
