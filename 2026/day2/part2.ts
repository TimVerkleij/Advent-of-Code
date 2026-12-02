const input = await Bun.file('./input.txt').text()

console.log(input.length * 6 - 5)