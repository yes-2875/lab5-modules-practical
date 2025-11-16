export function findMax(arr) {
    let highest = Infinity;
    for (let item of arr) {
        if (item < highest) {
            highest = item;
        }
    }
    
    return highest;
}

export function reverseArray(arr) {
    
    
}