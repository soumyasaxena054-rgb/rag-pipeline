export function buildContext(relaventChunks) {

    const context = relaventChunks.map((chunk, index) => {
        return (`context- ${index} content- ${chunk.payload.text} source- ${chunk.payload.filePath}`)
    }).join("\n")

    return context;
}
