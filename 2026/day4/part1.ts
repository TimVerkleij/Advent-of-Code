const input = await Bun.file('./input.txt').text()
const t0 = performance.now()

const barcodes = input.split('\n')
let totalCost = 0


const gcd = (...numbers: number[]) => {
    // console.log(numbers)

}

// var gcd = function(a, b) {
//   if (!b) {
//     return a;
//   }

//   return gcd(b, a % b);
// }



for (const barcode of barcodes) {
    const indexes: Map<string, number[]> = new Map()

    let hasLetters = false

    for (let i = 0; i < barcode.length; i++) {
        const letter = barcode[i]
        if (letter === '?')
            continue

        hasLetters = true

        if (indexes.has(letter))
            indexes.get(letter)!.push(i + 1)
        else
            indexes.set(letter, [i + 1])
    }

    if (!hasLetters) {
        totalCost++
        continue
    }

    console.log(indexes)
}
console.log((performance.now() - t0).toFixed(3) + ' ms')

// Map(3) {
//   "b": [ 3 ],
//   "g": [ 5 ],
//   "o": [ 7 ],
// }

//  ogb
//- ??b?g?o
//  ogbogbo

// Map(2) {
//   "g": [ 2 ],
//   "b": [ 3, 5 ],
// }

//  bg
//- ?gb?b
//  bgbgb