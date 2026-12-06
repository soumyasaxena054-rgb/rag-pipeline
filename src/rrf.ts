export function rrf(resultList, TopKfromrrf) {

    //smooting contant
    const c = 60

    // console.log("resultList:", resultList);

    const fused = new Map()

    for (const result of resultList) {
        let rank = 0
        for (const { payload } of result) {

            //created a new unique key so that we can use them while finding summition
            const key = payload.filePath + "#" + payload.paragraphIndex
            console.log(key);

            rank = rank + 1

            //creating the ket and map and stroing intial score as 0
            if (!fused.has(key)) fused.set(key, { payload, score: 0 })

            //adding the score using rrf formula
            fused.get(key).score += 1 / (c + rank)

            // console.log("rank:", rank, ":", 1 / (c + rank))

        }
    }
    console.log([...fused.values()].map((val) => val.payload.paragraphIndex + ": " + val.score))
    //retring the rlevant chunks using rrf function
    return ([...fused.values()].sort((a, b) => b.score - a.score))
}
