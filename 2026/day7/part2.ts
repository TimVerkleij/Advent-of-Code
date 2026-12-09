let input = await Bun.file('./input.txt').text()
// input = `A is at 10606,13707
// B is +17,-161 from A
// C is -91,+60 from D
// E is at 10379,13888
// G is +0,-0 from H
// SHOVEL is between F and C
// F is at 9960,13817
// D is between E and B`

const t0 = performance.now()

abstract class BaseLocation {
    type!: string
    x?: number
    y?: number

    constructor(x?: number, y?: number) {
        this.x = x
        this.y = y
    }
}
class ExactLocation extends BaseLocation {
    type = 'exact'

    constructor(x: number, y: number) {
        super(x, y)
    }
}

class BetweenLocation extends BaseLocation {
    type = 'between'
    locationA: string
    locationB: string

    constructor(locationA: string, locationB: string) {
        super()
        this.locationA = locationA
        this.locationB = locationB
    }
}

class RelativeLocation extends BaseLocation {
    type = 'relative'
    locationB: string
    xOffset: number
    yOffset: number

    constructor(locationB: string, xOffset: number, yOffset: number) {
        super()
        this.locationB = locationB
        this.xOffset = xOffset
        this.yOffset = yOffset
    }
}

const map = new Map<string, ExactLocation | BetweenLocation | RelativeLocation>()
const triplets: [string, string, string][] = []

input.split('\n').map(line => {
    const [location, _, ...parts] = line.split(' ')
    if (parts.includes('between')) {
        const [, locationA, , locationB] = parts
        map.set(location, new BetweenLocation(locationA, locationB))
        triplets.push([locationA, location, locationB])
    } else if (parts.includes('at')) {
        const [, cords] = parts
        const [x, y] = cords.split(',')
        map.set(location, new ExactLocation(+x, +y))
    } else {
        const [cords, , locationB] = parts
        const [x, y] = cords.split(',')
        map.set(location, new RelativeLocation(locationB, +x, +y))
    }
})

const set: Set<string> = new Set()
const queue: string[] = []
let head = 0

// const explore = (current: string) => {
//     const instruction = map.get(current)
//     if (!instruction) {
//         triplets.filter(x => x.includes(current)).map(x => {
//             // x.forEach(v => v !== current ? set.add(v) : 0)
//             queue.push(...x)
//             x.map(v => {
//                 if (v !== current) {
//                     explore(v)
//                 }
//             })
//         })
//     }
// }

const explore = (current: string): { x: number, y: number } => {
    const instruction = map.get(current)

    if (!instruction) {
        for (const triplet of triplets) {
            for (const location of triplet) {
                if (location !== current)
                    queue.push(location)
            }
        }

        while (head < queue.length) {

        }

        // triplets.filter(x => x.includes(current)).map(x => {
        //     // x.forEach(v => v !== current ? set.add(v) : 0)
        //     queue.push(...x)
        //     x.map(v => {
        //         if (v !== current) {
        //             explore(v)
        //         }
        //     })
        // })




        return { x: 0, y: 0 }
    }

    if (instruction instanceof RelativeLocation) {
        const cords = explore(instruction.locationB)
        instruction.x = cords.x + instruction.xOffset
        instruction.y = cords.y + instruction.yOffset
    } else if (instruction instanceof BetweenLocation) {
        const cordsA = explore(instruction?.locationA)
        const cordsB = explore(instruction?.locationB)
        instruction.x = (cordsA.x + cordsB.x) / 2
        instruction.y = (cordsA.y + cordsB.y) / 2
    }

    return { x: instruction.x!, y: instruction.y! }
}

const answer = explore('X')



console.log(queue)
console.log((performance.now() - t0).toFixed(3) + ' ms')

