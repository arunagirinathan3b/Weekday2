let a = 'malayalam'
let b = a.split('').reverse().join('');
console.log(b)
if (a === b){
    console.log('the given string is palindrome')
}
else {
    console.log('the given string is not palindrome')
}   

let c = 'bike'
let d = c.split('');
for (let i = d.length - 1; i >= 0; i--){
    console.log(d[i] + '');
}
console.log('')
if (c === d){
    console.log('the given string is palindrome')
}
else {
    console.log('the given string is not palindrome')
}