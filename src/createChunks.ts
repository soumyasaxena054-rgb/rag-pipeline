export async function createChunks(data) {

    return data.trim()
        .split("\n\n")
        .map((chunk) => chunk.trim())
        .filter((chunk) => chunk.length > 0)
}
