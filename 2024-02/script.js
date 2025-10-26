import fs from 'fs';

const input = fs.readFileSync('input.txt', 'utf8');

const inputArray = input.split('\n').map(line => line.split(' '));

let count = 0

for (let levelStr of inputArray) {

    const level = levelStr.map(Number)
    console.log(level)

    let isValid = true

    if (level[0] < level[1]) {
        
        for (let i = 1; i < level.length; i++) {
            let diff = level[i] - level[i-1]
            if (diff <= 0 || diff > 3) {
                // console.log(`this string is not valid: ${level}, because ${diff}`)
                isValid = false
                break
            }
        }

    }
    
    if (level[0] > level[1]) {
        for (let i = 1; i < level.length; i++) {
            let diff = level[i] - level[i-1]
            if (diff >= 0 || diff < -3) {
                // console.log(`this string is not valid: ${level}, because ${diff}`)
                isValid = false
                break
            }
        }
    }

    if (level[0] == level[1]) {
        isValid = false
    }

    if (isValid) {
        // console.log(level)
        count++
    }
}

console.log(count)