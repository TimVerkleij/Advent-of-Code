const input = await Bun.file('./input.txt').text()
const t0 = performance.now()

const regions = input.split('\n\n').map(region => region.split('\n')/*.map(row => row.split(''))*/)

console.log(regions)
// const shortestPath = (start: number, target: number, stickToTheEdges = false): number[] => {
//     const origin = new Map<number, number | null>([[start, null]])
//     const queue = [start]
//     let head = 0

//     while (head < queue.length) {
//         const current = queue[head++]

//         if (current === target) {
//             const path = []
//             for (let n = current; n !== null; n = origin.get(n)!) {
//                 path.push(n)
//             }
//             return path
//         }

//         for (const next of connections[current]) {
//             if (!origin.has(next)) {
//                 if (stickToTheEdges && connections[next].length > 3)
//                     continue

//                 queue.push(next)
//                 origin.set(next, current)
//             }
//         }

//     }

//     return []
// }

console.log((performance.now() - t0).toFixed(3) + ' ms')