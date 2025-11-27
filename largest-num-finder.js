/*
Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:

You should create a function largestOfAll that takes an array of arrays as an argument.
The function should return an array containing the largest number from each sub-array.
*/

const arr = [[4, 5, 1, 3], [13, 27, 18, 26], [32, 35, 37, 39], [1000, 1001, 857, 1]];

function largestOfAll(arr) {
    let max_nums = []
    for (let i=0; i<arr.length; i++) {
        max = arr[i][0]
        for (let j=0; j<arr[i].length; j++) {
            if (arr[i][j] > max) {
                max = arr[i][j]
            }
        }
        max_nums.push(max)
    }
    return max_nums
}

console.log(largestOfAll(arr))

/*
function largestOfAll(arr) {
    return arr.map(subArr => Math.max(...subArr));
}
*/

