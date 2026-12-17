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


// abstract class operation {
//     acc: number
//     modifier: number

//     constructor(acc: number, modifier: number) {
//         this.acc = acc
//         this.modifier = modifier
//     }
// }

// class addOperation extends operation {
//     run() {
//         return
//     }
// }
let accList = [2026]


for (let i = instructions.length - 1; i > -1; i--) {
    const instruction = instructions[i]
    const [, , valueA, operator, valueB, ifStatement, , operatorB, valueD] = instruction.split(' ')

    for (let j = 0; j < accList.length; j++) {
        let acc = accList[j]
        console.log('still going')
        let previousValue = acc

        if (operator == '+') {
            acc -= +valueB
        } else if (operator == '-') {
            acc = +valueA - acc
        }


        if (ifStatement) {
            const previousValid = operatorB == '>' ? previousValue <= +valueD : previousValue >= +valueD

            if (operatorB == '>') {
                if (acc <= +valueD) {
                    if (!previousValid) { accList.splice(j, 1); j-- }   // NEW
                    continue
                }
            } else if (operatorB == '<') {
                if (acc >= +valueD) {
                    if (!previousValid) { accList.splice(j, 1); j-- }   // NEW
                    continue
                }
            }

            if (previousValid) {
                console.log(previousValue)
                accList.unshift(previousValue)
                j++
            }
        }

        accList[j] = acc
        // console.log(accList.length)

    }
    // console.log(accList.length)
    accList = [...new Set(accList)]
}


console.log((performance.now() - t0).toFixed(3) + ' ms')
console.log(new Set(accList).size)

// acc 10

// 3 - acc

// -7
