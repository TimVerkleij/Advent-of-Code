const input = await Bun.file('./input.txt').text()
const t0 = performance.now()

const idList = input.split('\n')

const counter: Map<number, number> = new Map()

idList.forEach(x => {
    const id = +x
    if (counter.has(id)) {
        const value = counter.get(id)!
        counter.set(id, value + 1)
    } else {
        counter.set(id, 1)
    }
})

const sorted = [...counter.entries()].sort((a, b) => a[1] - b[1])

console.log((performance.now() - t0).toFixed(3) + ' ms')

console.log(+sorted[0][0] * +sorted[1][0] * +sorted[2][0])
