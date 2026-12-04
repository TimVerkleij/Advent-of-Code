const input = await Bun.file('./input.txt').text()
const t0 = performance.now()
const answer = input.length * 6 - 5

console.log((performance.now() - t0).toFixed(3) + ' ms')

console.log(answer)