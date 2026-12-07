let input = await Bun.file('./input.txt').text()
// input = `rgbrgbrgbr
// ?rv
// o??v???y
// ??bg?v??
// ??b?????
// ???`
const t0 = performance.now()

const barcodes = input.split('\n')
let totalCost = 0


const uniq = (value: number, index: number, array: number[]) => array.indexOf(value) === index


for (const barcode of barcodes) {
    const indexes: Map<string, number[]> = new Map()

    let hasLetters = false

    for (let i = 0; i < barcode.length; i++) {
        const letter = barcode[i]
        if (letter === '?')
            continue

        hasLetters = true

        if (indexes.has(letter))
            indexes.get(letter)!.push(i)
        else
            indexes.set(letter, [i])
    }

    if (!hasLetters) {
        totalCost++
        continue
    }

    const minLength = indexes.size
    for (let instructionLength = minLength; instructionLength <= barcode.length; instructionLength++) {
        const instructions: string[] = new Array(instructionLength)
        let nextLength = false
        for (const [letter, places] of indexes) {
            const instructionPositions = places.map(x => x % instructionLength).filter(uniq)
            for (const pos of instructionPositions) {
                if (instructions[pos]) {
                    nextLength = true;
                    break
                }
                instructions[pos] = letter
            }
            if (nextLength)
                break;
        }

        if (nextLength)
            continue


        totalCost += instructionLength
        break
    }
}

console.log((performance.now() - t0).toFixed(3) + ' ms')
console.log(totalCost)
