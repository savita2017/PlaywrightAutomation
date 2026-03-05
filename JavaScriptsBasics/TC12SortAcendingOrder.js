function sortAscending(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

// Example usage
const numbers = [5, 3, 8, 1, 2];
const sortedNumbers = sortAscending(numbers);
console.log(sortedNumbers); // Output: [1, 2, 3, 5, 8]