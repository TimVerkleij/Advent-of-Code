let input = await Bun.file('./input.txt').text()
// input = `7-8
// 6-9,8
// 1-4,6
// 5-7,6,2
// 9-2,4
// 3-1
// 8-3`

const t0 = performance.now()

const connections: Record<number, number[]> = {}

const manual = input.split('\n')

for (const instruction of manual) {
    const [light, connectedTo] = instruction.split('-')

    const lightConnections = connectedTo.split(',')

    if (!connections[+light])
        connections[+light] = []

    for (const connectedLight of lightConnections) {
        connections[+light].push(+connectedLight)

        if (connections[+connectedLight])
            connections[+connectedLight].push(+light)
        else
            connections[+connectedLight] = [+light]

    }
}

const cornerIds = []
const edgeIds = []

for (const [id, connectedLights] of Object.entries(connections)) {
    if (connectedLights.length === 2)
        cornerIds.push(id)

    if (connectedLights.length === 3)
        edgeIds.push(id)
}

const shortestPath = (start: number, target: number, stickToTheEdges = false): number[] => {
    const origin = new Map<number, number | null>([[start, null]])
    const queue = [start]
    let head = 0

    while (head < queue.length) {
        const current = queue[head++]

        if (current === target) {
            const path = []
            for (let n = current; n !== null; n = origin.get(n)!) {
                path.push(n)
            }
            return path
        }

        for (const next of connections[current]) {
            if (!origin.has(next)) {
                if (stickToTheEdges && connections[next].length > 3)
                    continue

                queue.push(next)
                origin.set(next, current)
            }
        }

    }

    return []
}

const sideLength = edgeIds.length / 4 + 2
let [firstCorner, secondCorner, thirdCorner, fourthCorner] = cornerIds

let cornerToCornerPath = shortestPath(+firstCorner, +secondCorner)
if (cornerToCornerPath.length > sideLength) {
    secondCorner = cornerIds[2]
    thirdCorner = cornerIds[1]
    cornerToCornerPath = shortestPath(+firstCorner, +secondCorner)
}

const sideTwo = shortestPath(+thirdCorner, +fourthCorner)

const middleOfSideOne = cornerToCornerPath[Math.floor(cornerToCornerPath.length / 2)]
const middleOfSideTwo = sideTwo[Math.floor(sideTwo.length / 2)]

const middleLine = shortestPath(middleOfSideOne, middleOfSideTwo)

console.log((performance.now() - t0).toFixed(3) + ' ms')
console.log(middleLine[Math.floor(middleLine.length / 2)])
