const input = await Bun.file('./input.txt').text()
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
    for (let instructionLength = minLength; instructionLength < barcode.length; instructionLength++) {
        const instructions: string[] = []
        for (const [letter, places] of indexes) {
            // console.log(letter, places)
            const instructionPositions = places.map(x => x % instructionLength).filter(uniq)
            for (const pos of instructionPositions) {
                if (instructions[pos]) {

                }
            }
            // console.log(instructionPositions)
        }
    }
}

console.log((performance.now() - t0).toFixed(3) + ' ms')

// Map(3) {
//   "b": [ 2 ],
//   "g": [ 4 ],
//   "o": [ 6 ],
// }


//!  ogb
//!  --bog-bog
//!- ??b?g??o
//!  ogbogbo

// Map(2) {
//   "g": [ 2 ],
//   "b": [ 3, 5 ],
// }

//!  bg
//!- ?gb?b
//!  bgbgb



//? o: 1            -> 1
//? r: 2            -> 2
//? g: 6, 9         -> 6, 0

//! ?or???gg
//! gorg--g
