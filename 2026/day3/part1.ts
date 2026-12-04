const input = await Bun.file('./input.txt').text()
const map = input.split('\n').map(x => x.split(''))
const t0 = performance.now()

const width = map[0].length
const height = map.length
let squares = 0

for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {

        if (map[y][x] === '.')
            continue

        let sideLength = 1
        while (sideLength + x < width && sideLength + y < height) {
            if (map[y][x + sideLength] === "#" && map[y + sideLength][x] === "#" && map[y + sideLength][x + sideLength] === "#")
                squares++

            sideLength++
        }
    }
}

console.log((performance.now() - t0).toFixed(3) + ' ms')
console.log(squares)