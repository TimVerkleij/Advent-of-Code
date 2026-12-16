let input = await Bun.file('./input.txt').text()
// input = `###################
// #@#...#@....#@....#
// #.#.#.#.###.#.#####
// #...#.#.#.#.#.#...#
// #.#####.#.#.#.#.#.#
// #....S#...#S#...#S#
// ###################

// #########################
// #@..#.#@....#@..#.#@....#
// #.###.#.#####.#.#.#####.#
// #.....#.#...#.#.#.#.#...#
// #####.#.#.###.###.#.#.###
// #....S#....S#....S#....S#
// #########################

// #########################
// #@..#...#@....#.#@......#
// #.#.#.#.#.#####.#.#.#####
// #.#...#.#.#.....#.#.....#
// #.#######.#.###.#.#####.#
// #...#...#.#...#.#.#...#.#
// #.#.#.###.###.#.#.###.#.#
// #.#....S#.....#S#...#..S#
// #########################`
const t0 = performance.now()

type cords = { x: number, y: number, n: number }
const cordsToKey = (cords: cords) => `${cords.x},${cords.y},${cords.n}`
const keyToCords = (key: string) => {
    const [x, y, n] = key.split(',')
    return { x, y, n }
}


const robots: cords[] = []
const shelters: cords[] = []

const regions = input.split('\n\n').map(x => x.split('\n'))

for (let i = 0; i < regions.length; i++) {
    regions[i]
        .map((row, y) => row.split('')
            .map((cell, x) => {
                if (cell == '@') {
                    robots.push({ x, y, n: i })
                } else if (cell == 'S') {
                    shelters.push({ x, y, n: i })
                }

                return cell
            })
        )
}


// const regions = input.split('\n\n').map((region, n) => region.split('\n').map((row, y) => row.split('').map((cell, x) => {
//     if (cell == '@') {
//         robots.push({ x, y })
//     } else if (cell == 'S') {
//         shelters.push({ x, y })
//     }

//     return cell
// })))

const possibleDirections = (cords: cords) => {
    const region = regions[cords.n]
    const directions: cords[] = []
    for (let i = -1; i < 2; i++) {
        for (let j = -1; j < 2; j++) {
            if (Math.abs(j + i) !== 1)
                continue
            const cell = region[cords.y + i][cords.x + j]
            if (cell == '.' || cell == 'S')
                directions.push({ x: cords.x + j, y: cords.y + i, n: cords.n })
        }
    }

    return directions
}

const shortestPath = (start: cords, target: cords): number => {
    const origin = new Map<string, cords | null>([[cordsToKey(start), null]])
    const queue = [start]
    let head = 0

    while (head < queue.length) {
        const current = queue[head++]
        // console.log(current, target)
        if (cordsToKey(current) === cordsToKey(target)) {
            const path = []
            for (let n = current; n !== null; n = origin.get(cordsToKey(n))!) {
                path.push(n)
            }
            return path.length - 1
        }

        const directions = possibleDirections(current)
        // console.log(directions)
        for (const next of directions) {
            if (!origin.has(cordsToKey(next))) {

                queue.push(next)
                origin.set(cordsToKey(next), current)
            }
        }

    }

    return -1
}

let total = 1

for (let i = 0; i < regions.length; i++) {
    let distanceSum = 0
    for (const robot of robots.filter(x => x.n == i)) {
        for (const shelter of shelters.filter(x => x.n == i)) {
            const distance = shortestPath(robot, shelter)
            if (distance !== -1)
                distanceSum += distance
        }
    }

    total *= distanceSum

}


console.log((performance.now() - t0).toFixed(3) + ' ms')
console.log(total)