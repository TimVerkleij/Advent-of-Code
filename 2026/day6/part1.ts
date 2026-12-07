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

// console.log(cornerIds)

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



// console.log(shortestPath(64, 1127).length)

console.log((performance.now() - t0).toFixed(3) + ' ms')