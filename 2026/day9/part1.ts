let input = await Bun.file('./input.txt').text()
// input = `..........
// .|.F..|...
// ..|....-..
// ...L.F-..J
// L...#...-.
// .....-...|
// ..7#L..|..
// |.........
// ..||..-.-.
// ..........`

// input = `...#..
// ......
// F...F.
// L..7..
// ......
// ...#..`

const t0 = performance.now()
let totalTime = 0
const printTimes = {
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13,
}
const map = input.split('\n').map((x, y) => x.split('').map((v, i) => {
    if (v !== '.' && v !== '#')
        totalTime += printTimes[v as '|' | '-' | 'F' | '7' | 'L' | 'J'] * (1 + y + i * 1000)

    return v
}))

const tiles = {
    'up': ['L', 'J', '|'],
    'down': ['F', '7', '|'],
    'left': ['7', 'J', '-'],
    'right': ['F', 'L', '-'],
}

const up = 0b11000000
const down = 0b00110000
const left = 0b00001100
const right = 0b00000011

const tileCodes = {
    [up + down]: '|',
    [left + right]: '-',
    [left + down]: '7',
    [up + right]: 'L',
    [right + down]: 'F',
    [up + left]: 'J',
}

const tileCodesKeys = Object.keys(tileCodes).map(x => +x)

// 11000000 up
// 00110000 down
// 00001100 left
// 00000011 right

// 0: cannot connect
// 1: could connect
// 1.5: must connect
const canConnect = (cell: string | undefined, direction: 'up' | 'down' | 'left' | 'right') => {
    if (!cell || cell === '#')
        return 0

    if (cell === '.')
        return 1

    return tiles[direction].includes(cell) ? 1.5 : 0
}

const exploreSurroundingCells = (x: number, y: number) => {
    return {
        up: canConnect(map[y - 1]?.[x], 'down'),
        down: canConnect(map[y + 1]?.[x], 'up'),
        left: canConnect(map[y][x - 1], 'right'),
        right: canConnect(map[y][x + 1], 'left'),
    }
}

//must
// 11000000 up
// 00110000 down
// 00001100 left
// 00000011 right

// 11001100 up + left => J
// 11000011 up + right => L

//could
// 10000000 up
// 00100000 down
// 00001000 left
// 00000010 right

// 10001000 (up, left) => J
// 10000010 (up, right) => L

// mixed
// 11101110 up + left (down + right) => 11101110 & 11001100 => 11001100 => J
// 10101000 (up, down, left) => 10101000 | 10001000 => 10101000 X


const determineCorrectTile = (connectionsCode: number) => {
    // console.log('conn: ' + connectionsCode.toString(2).padStart(8, '0'))
    const mustUp = (up & connectionsCode) == up
    const mustDown = (down & connectionsCode) == down
    const mustLeft = (left & connectionsCode) == left
    const mustRight = (right & connectionsCode) == right

    const mustCount = +mustUp + +mustDown + +mustLeft + +mustRight

    if (mustCount == 2) {
        for (const tileCodeKey of tileCodesKeys) {
            if (tileCodes[tileCodeKey & connectionsCode]) {
                return tileCodes[tileCodeKey]
            }
        }
    }

    const maybeMask = 0b01010101
    // console.log('mask: ' + maybeMask.toString(2).padStart(8, '0'))
    // filter with maybeMask to only allow directions that do not have the maybe bit turned on
    // if initial code was 0b11101011
    // result will be      0b00101000
    const exclusivelyMaybe = (connectionsCode & 0b10101010) & ((0b01010101 ^ connectionsCode) << 1)

    // const exclusivelyMaybe = ((maybeMask ^ connectionsCode) << 1) & 0b10101010
    // console.log(`maybe ${(maybeMask ^ connectionsCode).toString(2).padStart(8, '0')}`)
    // console.log(`bitsh ${((maybeMask ^ connectionsCode) << 1).toString(2).padStart(8, '0')}`)
    // console.log(`filtr ${(((maybeMask ^ connectionsCode) << 1) & 0b10101010).toString(2).padStart(8, '0')}`)
    const maybeUp = (up & exclusivelyMaybe) == up / 1.5
    const maybeDown = (down & exclusivelyMaybe) == down / 1.5
    const maybeLeft = (left & exclusivelyMaybe) == left / 1.5
    const maybeRight = (right & exclusivelyMaybe) == right / 1.5

    const maybeCount = +maybeUp + +maybeDown + +maybeLeft + +maybeRight

    if (maybeCount + mustCount === 2) {
        const totalMust = (+mustUp * up) + (+mustDown * down) + (+mustLeft * left) + (+mustRight * right)
        const totalMaybe = (+maybeUp * up) + (+maybeDown * down) + (+maybeLeft * left) + (+maybeRight * right)

        const key = totalMaybe + totalMust

        for (const tileCodeKey of tileCodesKeys) {
            if (tileCodes[tileCodeKey & key]) {
                return tileCodes[tileCodeKey]
            }
        }
    }

    // if((maybeCount == 2 && mustCount == 0) || (maybeCount == 1 && mustCount == 1)) {

    // }
    // return up ? down ? '|' : left ? 'J' : 'L' : down ? left ? '7' : 'F' : '-'
    // const directions = [up, down, left, right]
    // let amountOfMustConnects = 0
    // let amountOfCouldConnects = 0
    // for (const direction of directions) {
    //     if (direction == 2)
    //         amountOfMustConnects++
    //     if (direction == 1)
    //         amountOfCouldConnects++
    // }

    // for (let i = 0; i < directions.length; i++) {

    // }


    // if (up == 2) {
    //     if (down == 2)
    //         return '|'
    //     if (left == 2)
    //         return 'J'
    //     if (right == 2)
    //         return 'L'
    // } else if (down == 2) {
    //     if (left == 2)
    //         return '7'
    //     if (right == 2)
    //         return 'F'
    // } else if (right == 2) {
    //     if (left == 2)
    //         return '-'
    // }


}


// | takes 2 microseconds to print.
// - takes 3 microseconds to print.
// F takes 5 microseconds to print.
// 7 takes 7 microseconds to print.
// L takes 11 microseconds to print.
// J takes 13 microseconds to print.



let hasUpdated = true
while (hasUpdated) {
    hasUpdated = false
    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            if (map[y][x] !== '.')
                continue

            const { up, down, left, right } = exploreSurroundingCells(x, y)

            const connectionsCode = 0b10000000 * up + 0b00100000 * down + 0b00001000 * left + 0b00000010 * right
            // const count = +up + +down + +left + +right

            // if (count !== 2)
            //     continue

            const newTile = determineCorrectTile(connectionsCode)

            if (newTile) {
                map[y][x] = newTile
                totalTime += printTimes[newTile as '|' | '-' | 'F' | '7' | 'L' | 'J'] * (1 + y + x * 1000)
                hasUpdated = true
            }
        }
    }
}

const t1 = performance.now()

for (const row of map) {
    console.log(row.join(''))
}

console.log((t1 - t0).toFixed(3) + ' ms')
console.log(totalTime)
