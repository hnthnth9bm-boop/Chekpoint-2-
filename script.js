function reverseString(str) {  
    return str.split("").reverse().join("");
}
function findMaxMin(arr) {
    let max = Math.max(...arr);
    let min = Math.min(...arr);
    return { max, min };
}
function countCharacters(str) {
    return str.length;
}