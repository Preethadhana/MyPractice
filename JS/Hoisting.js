

//----------------Var-----------------//

channel = "Global Tech Byte"

var channel =  "GTB"

console.log(channel)                        // GTB
 

//------------let---------------------//

chan = "Global Tech Byte"

let chan = "GTB"

console.log(chan)                //Cannot access 'chan' before initialization


     //without hoisting


let channel1 = "Global Tech Byte"

channel1 = "Consulting"

console.log(channel1)               //Consulting



//-------------const----------------------//


item= 'Food'

const item = "Juice"

console.log(item)        //Cannot access 'item' before initialization



  // without hoisting

const item1 =  "GTB"

item1 = "Global Tech Byte"

console.log(item1)         //  Uncaught TypeError: Assignment to constant variable.



//Function Hoisting

//Function Declaration

HelloFunc()

function HelloFunc(){
    console.log("Function Hoisting")       //Function Hoisting
}



//Function Expression


funcExp()                        //Uncaught ReferenceError: Cannot access 'funcExp' before initialization
const funcExp =()=>{
     console.log("This is a Function Expression")
}


//Without Hoisting

const funcExp1 =()=>{
     console.log("This is a Function Expression")
}

funcExp1()                 //This is a Function Expression