let input = await Bun.file('./input.txt').text()
// input = `[9] [*9] [/2] [1->9] [oct] [bksp]`
const t0 = performance.now()

const operators = {
    "divide": (initialValue: string, buttonValue: number, secondButtonValue?: number): string => Math.floor(+initialValue / +buttonValue).toString(),
    "multiply": (initialValue: string, buttonValue: number, secondButtonValue?: number): string => Math.floor(+initialValue * +buttonValue).toString(),
    "append": (initialValue: string, buttonValue: number, secondButtonValue?: number): string => initialValue === "0" ? buttonValue.toString() : initialValue + buttonValue,
    "bksp": (initialValue: string, buttonValue?: number, secondButtonValue?: number): string => initialValue.length === 1 ? "0" : initialValue.slice(0, initialValue.length - 1),
    "replace": (initialValue: string, buttonValue: number, secondButtonValue: number): string => initialValue.replaceAll(buttonValue.toString(), secondButtonValue.toString()),
    "oct": (initialValue: string, buttonValue?: number, secondButtonValue?: number): string => (+initialValue).toString(8),
}

const determineOperator = (button: string) => {
    const removedBrackets = button.slice(1, button.length - 1)
    if (Object.keys(operators).includes(removedBrackets))
        return operators[removedBrackets as "bksp" | "oct"]

    return removedBrackets[0] === "/" ? operators.divide : removedBrackets[0] === "*" ? operators.multiply : removedBrackets.includes("->") ? operators.replace : operators.append
}

const extractDigits = (button: string): [number, number] => button.match(/\d+/g) as unknown as [number, number]

const buttons = input.split(' ')


const set = new Set()

const pressButton = (button: string, currentValue: string) => {
    return determineOperator(button)(currentValue, ...extractDigits(button) ?? [])
}

const explore = (currentValue: string, depth = 0) => {
    // console.log(currentValue, depth)
    for (const button of buttons) {
        const newValue = pressButton(button, currentValue)
        // console.log(`Pressed: ${button}, new value: ${newValue}`)
        if (newValue.length > 4 || set.has(newValue))
            continue

        set.add(newValue)
        explore(newValue, depth + 1)
    }
}

explore("0")
// let pointers = parseInt("1000", buttons.length)

// while (pointers < parseInt("2000", buttons.length)) {
//     for (let buttonCount = 1; buttonCount <= 3; buttonCount++) {
//         // console.log(`${buttonCount} buttons`)
//         for (let i = 0; i < buttonCount; i++) {
//             const indexOfButtonToPress = +pointers.toString(buttons.length).split('')[i + 1]
//             if (!buttons[indexOfButtonToPress])
//                 console.log(buttons, indexOfButtonToPress)
//             pressButton(buttons[indexOfButtonToPress])
//             // console.log(`pressed button ${buttons[indexOfButtonToPress]}, new value: ${displayedValue}`)
//             set.add(displayedValue)
//         }
//         displayedValue = "0"
//     }
//     pointers++
// }

let sum = 0
set.forEach((x: any) => sum += +x)
console.log(sum)
console.log((performance.now() - t0).toFixed(3) + ' ms')
