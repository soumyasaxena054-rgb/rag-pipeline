
const stopWords = new Set([
    "is", "are", "am", "was", "were", "be", "been", "being",
    "the", "a", "an",
    "and", "or", "but",
    "of", "in", "on", "at", "to", "for", "from", "by", "with",
    "what", "which", "who", "whom", "whose",
    "how", "when", "where", "why",
    "do", "does", "did", "doing",
    "have", "has", "had",
    "can", "could", "will", "would", "should", "shall",
    "may", "might", "must",
    "this", "that", "these", "those",
    "it", "its", "they", "them", "their",
    "he", "she", "we", "you", "i", "me", "my",
    "as", "if", "then", "than", "so",
    "not", "no", "yes",
    "very", "just", "also", "only"
])

export function tokenize(text: string): string[] {
    const tokens = text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter(token =>
            token.length > 0 && !stopWords.has(token)
        )

    return [...new Set(tokens)]
}
