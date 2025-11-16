export function findMax(arr) {
    let highest = 0;
    for (let item of arr) {
        if (item > highest) {
            highest = item;
        }
    }
    
    return highest;
}

export function reverseArray(arr) {
    return arr.reverse();
}