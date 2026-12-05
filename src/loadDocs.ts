import { readFile } from "node:fs/promises"

export async function loadDocs(filePath) {
    const data = await readFile(filePath, "utf8")
    return data
}


