const input = await Bun.file('./input.txt').text()
const t0 = performance.now()


const sqrt = Math.sqrt
const abs = Math.abs
const round = Math.round
const calculateDistance = (xA: number, yA: number, xB: number, yB: number) => round(sqrt(abs(xA - xB) ** 2 + abs(yA - yB) ** 2))

const trees = new Set<string>()

const rows = input.split('\n')

// find and store all trees
for (let y = 0; y < rows.length; y++) {
    const row = rows[y]
    for (let x = 0; x < row.length; x++) {
        const cell = row[x]
        if (cell === "#") {
            trees.add(`${x},${y}`)
        }
    }
}

for (const tree of trees) {
    const [x, y] = tree.split(',').map(x => +x)

    const distances: Record<number, [number, number][]> = {}

    for (const tree2 of trees) {
        const [x2, y2] = tree2.split(',').map(x => +x)
        const distance = calculateDistance(x, y, x2, y2)
        distances[distance] ? distances[distance].push([x2, y2]) : distances[distance] = [[x2, y2]]
    }
    // console.log(distances)
    // break
}


console.log((performance.now() - t0).toFixed(3) + ' ms')
