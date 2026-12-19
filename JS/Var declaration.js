 //  Var declaration in Function 

function greet(){
    var info = "RUBY"
    console.log("Function declaration", info)  
}
greet()
console.log("Global", info)    // Uncaught ReferenceError: info is not defined


 //  Var declaration in Block

 for (i=0;i<5;i++){
    var info = "GRIFFIN"
     console.log("Local", info)    // Local GRIFFIN   Global GRIFFIN
 }

console.log("Global", info)


 //  Let declaration in Block

 for (i=0;i<1;i++){
    let info = "GRIFFIN"
     console.log("Local", info)    
     info = "RUBY"
     console.log("Reassigned", info)    // Local GRIFFIN   Reassigned RUBY

 }

console.log("Global", info)  //  Uncaught ReferenceError: info is not defined


// use const to avoid reassigning


for (i=0;i<1;i++){
    const  info = "GRIFFIN"
     console.log("Local", info)    
     info = "RUBY"
     console.log("Reassigned", info)    // Uncaught TypeError: Assignment to constant variable.

 }

console.log("Global", info) 
