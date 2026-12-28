/* let a = 'ten'
let b = 'will'
function anagram(a,b){
if (a === b){
console.log('the given strings are anagrams')
}
else if (a!== b){
    console.log('the given strings are not anagrams')
}
}
anagram(a,b); */

let a = 'listen'
let b = 'silent'
function anagram(a,b){
    a = a.split('').sort().join('');
    b = b.split('').sort().join('');
    if (a === b){
        console.log('true')
    }
    else {
        console.log('false')
    }
}

anagram(a,b);

let e = 'hello'
let f = 'world'
function anagram(e,f){
    e = e.split('').sort().join('');
  f = f.split('').sort().join('');
    if (e === f){
        console.log('true')
    }
    else {
        console.log('false')
    }
}
anagram(e,f);