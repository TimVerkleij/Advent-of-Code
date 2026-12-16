let input = await Bun.file('./input.txt').text()
// input = `acc = acc + 48 if acc < 460
// acc = 1538 - acc
// acc = 2109 - acc if acc > 1055
// acc = acc + 513
// acc = acc + -8 if acc > 1554
// acc = 3937 - acc
// acc = 4773 - acc if acc > 2385
// acc = acc + 1 if acc > 2380
// acc = 4765 - acc if acc < 2382
// acc = acc + -1 if acc < 2384
// acc = 4769 - acc if acc < 2385
// acc = acc + -359`
const t0 = performance.now()

const instructions = input.split('\n')

let acc = 2026

for (const instruction of instructions) {
    const [, , valueA, operator, valueB, ifStatement, , operatorB, valueD] = instruction.split(' ')
    if (ifStatement) {
        if (operatorB == '>') {
            if (acc <= +valueD) {
                continue
            }
        } else if (operatorB == '<') {
            if (acc >= +valueD) {
                continue
            }
        }
    }

    if (operator == '+') {
        acc += +valueB
    } else if (operator == '-') {
        acc = +valueA - acc
    }
}

console.log((performance.now() - t0).toFixed(3) + ' ms')
console.log(acc)