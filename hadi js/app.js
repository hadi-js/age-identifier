let a = prompt("Hey, Whats your age?")
a = Number.parseInt(a)
if (a<0) {
    console.log("invalid age")

}
else if (a<9){
    alert("You are a kid and you cant event think of vaping")
}
else if (a<18 && a>=9){
    alert("You are a kid and you can think of vaping at 18")
}
else {
    alert("You are an adult and now you can think of vaping ")
}
console.log("done")
// Ternary Operator
console.log("You can", (a<18? "Cant Vape": "drive"))