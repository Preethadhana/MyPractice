let dt = new Date();

console.log(typeof(dt))   //  object 

let dtMtd = Date();

console.log(typeof(dtMtd))    //string


console.log(dt.getFullYear())  //2026
console.log(dt.getDate())    //21
console.log(dt.getDay())    //1       whisch is monday, (0-6)
console.log(dt.getMonth())     //11      which is Dec ,  (0-11)
console.log(dt.getHours())    //16
console.log(dt.getMinutes())     //41
console.log(dt.getSeconds())   //  27


let obj = {}

if(Boolean(obj) === true){
    console.log("Iam a empty object")
    console.log(Boolean(obj))     // true
}

let arr = []

console.log(Boolean(arr))     //true


//toLocaleDateString() is a JavaScript Date method used to convert a date into a 
// readable string based on a particular locale (country or language format).


console.log(dt.toLocaleDateString("en-IN"));    //   21/12/2026     DD/MM/YYYY
console.log(dt.toLocaleDateString("en-US"));    //   12/21/2026     MM/DD/YYYY

console.log(
  dt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",                              //    21 Dec 2026
    year: "numeric"
  })
);



dt.setFullYear(2030);
dt.setMonth(2);
dt.setDate(19);


console.log(dt)     //  Tue Mar 19 2030 18:06:26 GMT+0530 (India Standard Time)
