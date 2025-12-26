function f() {
    // hoisting = הנפה
    // var מעלה למעלה את כל הגדרות המשתנים שע"י
    // var x 
    // var i
    for (var i = 0; i < 10; i++) {
        console.log(i);
    }
    console.log(i); // 10

    console.log(x); // undefined
    var x = 20;
    var x = 100;
    console.log(x); // 100
}

// const/let
// console.log(a); // ERROR
let a = 100;
console.log(a);
