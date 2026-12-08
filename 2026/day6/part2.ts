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

// console.log({ x: 47 - 29, y: 59 - 30 })
// console.log(shortestPath(1, 2).length)

const getCandidatesPerAnchor = (anchorId: number, anchorCords: { x: number, y: number }, targetId: number) => {
    const anchor = { id: anchorId, cords: anchorCords, distance: shortestPath(anchorId, targetId).length - 1 }

    const { x: ax, y: ay } = anchor.cords
    const d = anchor.distance
    const candidates: [number, number][] = []
    for (let i = 0; i < d; i++) {
        candidates.push([ax - d + i, ay + i])   // left -> top
        candidates.push([ax + i, ay + d - i])   // top -> right
        candidates.push([ax + d - i, ay - i])   // right -> bottom
        candidates.push([ax - i, ay - d + i])   // bottom -> left
    }
    return candidates
}


const distances = []
distances.push({ id: 1, cords: { x: 47, y: 30 }, distance: shortestPath(1, 2026).length - 1 })
distances.push({ id: 2, cords: { x: 29, y: 59 }, distance: shortestPath(2, 2026).length - 1 })
distances.push({ id: 3, cords: { x: 56, y: 35 }, distance: shortestPath(3, 2026).length - 1 })

distances.sort((a, b) => a.distance - b.distance)
const closestAnchor = distances[0]
const candidates = getCandidatesPerAnchor(closestAnchor.id, closestAnchor.cords, 2026)

const secondAnchor = distances[1]
const thirdAnchor = distances[2]
const possibleCandidates = candidates.filter(x => Math.abs(x[0] - secondAnchor.cords.x) + Math.abs(x[1] - secondAnchor.cords.y) === secondAnchor.distance).filter(x => Math.abs(x[0] - thirdAnchor.cords.x) + Math.abs(x[1] - thirdAnchor.cords.y) === thirdAnchor.distance)

// console.log(possibleCandidates)

// Need a 4th anchor point. choosing top left (0,0) since we know all corners

// distance from the corner
//1 - 47,30 -> 77
//2 - 29,59 -> 88
//3 - 56,35 -> 91


//grid
// ........................................................
// ........................................................
// ........................................................
// ........................................................
// ........................................................
// ........................................................
// ...........................................1............
// ........................................................
// ........................................................
// ........................................................
// ........................................................
// ...................................................3....
// ........................................................
// ........................................................
// ........................................................
// ........................................................
// ........................................................
// ........................................................
// ........................................................
// ........................2...............................
// ........................................................
// ........................................................
// ........................................................
// ........................................................

const distancesFromCornerToAnchorpoints = cornerIds.map(x => {
    return {
        distanceToAnchors: [
            { distance: shortestPath(1, +x).length - 1, id: 1 },
            { distance: shortestPath(2, +x).length - 1, id: 2 },
            { distance: shortestPath(3, +x).length - 1, id: 3 },
        ],
        id: x
    }
})


const distances2 = []
distances2.push({ id: 1, cords: { x: 47, y: 30 }, distance: shortestPath(1, 2026).length - 1 })
distances2.push({ id: 2, cords: { x: 29, y: 59 }, distance: shortestPath(2, 2026).length - 1 })
distances2.push({ id: 3, cords: { x: 56, y: 35 }, distance: shortestPath(3, 2026).length - 1 })

distances2.sort((a, b) => a.distance - b.distance)
const closestCorner = distances2[0]
const candidates2 = getCandidatesPerAnchor(closestCorner.id, closestCorner.cords, +cornerIds[0])

const secondAnchor2 = distances2[1]
const thirdAnchor2 = distances2[2]

// const possibleCandidates2 = candidates2.filter(x => Math.abs(x[0] - secondAnchor2.cords.x) + Math.abs(x[1] - secondAnchor2.cords.y) === secondAnchor2.distance).filter(x => Math.abs(x[0] - thirdAnchor2.cords.x) + Math.abs(x[1] - thirdAnchor2.cords.y) === thirdAnchor2.distance)
console.log(candidates2)
// console.log(possibleCandidates2)
// console.log(JSON.stringify(distancesFromCornerToAnchorpoints))

console.log((performance.now() - t0).toFixed(3) + ' ms')
