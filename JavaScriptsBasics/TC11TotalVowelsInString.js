function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;

    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}

// Example usage
const inputString = "Hello World";
const totalVowels = countVowels(inputString);
console.log(`Total vowels in "${inputString}": ${totalVowels}`);