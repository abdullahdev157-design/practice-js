let rand = Math.random()
let first, second, third;
if(rand<=0.33) {
    first = "Abdullah"
}
else if(rand>0.33 && rand<=0.66 ) {
    first = "Ramzan"
}
else {
    first = "Harry"
}
if(rand<=0.33) {
    second = "dot"
}
else if(rand>0.33 && rand<=0.66 ) {
    second = "slash"
}
else {
    second = "at"
}
if(rand<=0.33) {
    third = "com"
}
else if(rand>0.33 && rand<=0.66 ) {
    third = "came"
}
else {
    third = "come"
}
console.log(`${first}${second}${third}`)