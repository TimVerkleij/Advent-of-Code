let input = await Bun.file('./input.txt').text()
input = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`

const t0 = performance.now()

const map = new Map<string, ExactLocation | BetweenLocation | RelativeLocation>()

const instructions = input.split('\n').map(line => {
    const [location, _, ...parts] = line.split(' ')
    if (parts.includes('between')) {

    }
})

console.log((performance.now() - t0).toFixed(3) + ' ms')


class ExactLocation {
    type = 'exact'
    location: string
    x: number
    y: number

    constructor(location: string, x: number, y: number) {
        this.location = location
        this.x = x
        this.y = y
    }
}

class BetweenLocation {
    type = 'between'
    location: string
    locationA: string
    locationB: string

    constructor(location: string, locationA: string, locationB: string) {
        this.location = location
        this.locationA = locationA
        this.locationB = locationB
    }
}

class RelativeLocation {
    type = 'relative'
    location: string
    locationB: string
    xOffset: number
    yOffset: number

    constructor(location: string, locationB: string, xOffset: number, yOffset: number) {
        this.location = location
        this.locationB = locationB
        this.xOffset = xOffset
        this.yOffset = yOffset
    }
}