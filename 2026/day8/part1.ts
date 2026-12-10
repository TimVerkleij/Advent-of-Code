let input = await Bun.file('./input.txt').text()
// input = `Seed: abcde
// Password start: 60
// Password length: 8`
const t0 = performance.now()

const [seed, start, length] = input.split('\n').map(x => x.split(': ')[1])

let password = seed

let head = 0
let copyLength = 1

while (password.length < +start + +length) {
    let copyString = ''
    for (let i = 0; i < copyLength; i++) {
        copyString += password[head - i]
    }
    password += copyString
    head += 2
    copyLength++
}

console.log(password.slice(+start - 1, +start + +length - 1))

console.log((performance.now() - t0).toFixed(3) + ' ms')
