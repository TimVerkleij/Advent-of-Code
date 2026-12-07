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

// The light with ID 1 goes at coordinates 47,30.
// The light with ID 2 goes at coordinates 29,59.
// The light with ID 3 goes at coordinates 56,35.

const distances = []
distances.push({ id: 1, cords: { x: 47, y: 30 }, distance: shortestPath(+1, 2026).length })
distances.push({ id: 2, cords: { x: 29, y: 59 }, distance: shortestPath(+2, 2026).length })
distances.push({ id: 3, cords: { x: 56, y: 35 }, distance: shortestPath(+3, 2026).length })

distances.sort((a, b) => a.distance - b.distance)

console.log(distances)

//calculate all candidates for the anchor point with the smallest distance to the target
const currentAnchor = distances[0]
const minValue = -currentAnchor.distance
const maxValue = currentAnchor.distance
let currentXOffset = minValue
let currentYOffset = 0
const candidates: [number, number][] = []
while (Math.abs(currentXOffset) + Math.abs(currentYOffset) === currentAnchor.distance) {
    candidates.push([currentAnchor.cords.x + currentXOffset, currentAnchor.cords.y + currentYOffset])
    currentXOffset++
    currentYOffset++
}


currentXOffset = 0
currentYOffset = minValue
while (Math.abs(currentXOffset) + Math.abs(currentYOffset) === currentAnchor.distance) {
    candidates.push([currentAnchor.cords.x + currentXOffset, currentAnchor.cords.y + currentYOffset])
    currentXOffset++
    currentYOffset++
}

currentXOffset = maxValue
currentYOffset = 0
while (Math.abs(currentXOffset) + Math.abs(currentYOffset) === currentAnchor.distance) {
    candidates.push([currentAnchor.cords.x + currentXOffset, currentAnchor.cords.y + currentYOffset])
    currentXOffset--
    currentYOffset++
}

currentXOffset = 0
currentYOffset = maxValue
while (Math.abs(currentXOffset) + Math.abs(currentYOffset) === currentAnchor.distance) {
    candidates.push([currentAnchor.cords.x + currentXOffset, currentAnchor.cords.y + currentYOffset])
    currentXOffset++
    currentYOffset--
}

const secondAnchor = distances[2]
console.log(candidates.filter(x => x[0] + x[1] === secondAnchor.cords.x + secondAnchor.cords.y))


console.log((performance.now() - t0).toFixed(3) + ' ms')
