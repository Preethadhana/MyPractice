//--------------------Function declaration---------------------------//

function hello(){
    console.log("This is Ruby ")
}
hello()

//------------------Function Expression-------------------------//

const funexp = function hello(){
    console.log("Ruby Griffin ")
}
funexp()


//-------------------------Anonymous Funtion--------------------------//

const AnonFunc = function (){
    console.log('This is anonmous function')
}
AnonFunc()

//-------------------------Arrow Function------------------------------//


const arrowfunc=()=>{
    console.log("This is arrow function")
}
arrowfunc()


//-----------------------Arrow Function with single Argument----------//

const square = (length) =>{
    return length * length
}

const total = square(50)                //2500

console.log(total)


      //----OR---------//

const sqr = (len)=> len * len

console.log (sqr(20))                   //400


//-----------------------Arrow Function with multiple Argument----------//

const rectangle = (length, breadth) =>{
    return length * breadth
}

const total1 = rectangle(30,10)

console.log(total1)                          //300

           ////-----OR------///////

const rectangle1 = (length,breadth) => length*breadth


const total2 = rectangle(40,20)

console.log(total2)                         //800


//----------------------- Objects without Arrow function ------------------//


const Obj = {
    name: "Ruby",
    id: 56,
    getdetails(){
        return `My name is ${this.name} and My Id is ${this.id}`
    }
}

const result = Obj.getdetails()

console.log(result)          //My name is Ruby and My Id is 56

    //--------OR---------//


const Obj1 = {
    name: "Ruby",
    id: 56,
    getdetails(){
        return `My name is ${Obj1.name} and My Id is ${Obj1.id}`
    }
}

const result1 = Obj1.getdetails()

console.log(result)               // My name is Ruby and My Id is 56


//-----------------------------Arrow Function in Objects---------------------//


const arrowObj = {
    name:"Griffin",
    age: 24,
    getdata:()=>{
          return `My name is ${this.name} and My Age is ${this.age}`
    }
}

const res = arrowObj.getdata()

console.log(res)         //My name is  and My Age is undefined

//Arrow functions do not have their own this


              //-----OR---------//


const arrowObj1 = {
    name:"Griffin",
    age: 24,
    getdata:()=>{
          return `My name is ${arrowObj1.name} and My Age is ${arrowObj1.age}`
    }
}

const res1 = arrowObj1.getdata()

console.log(res1)              //My name is Griffin and My Age is 24



//------------------Arrow Function as Callback----------------------------//

const arrVar = [20,50,70,20,60,60]

const totaldata = arrVar.map((arr) =>{
return arr * 100;
})

console.log(totaldata)        //[2000,5000,7000,2000,6000,6000]


    //----OR---------//

const tataldata = arrVar.map((arr)=> arr* 10)

console.log(tataldata)              //[200,500,700,200,600,600]


//------------Returning object Literal in Arrow function-----------//
// Normal Function

function objRtn(){
    return{
        title: "Health",
        Id: 23,
        Firstname: "Griffin"
    }
}

const createdObj = objRtn()

console.log(createdObj)

//{
//     "title": "Health",
//     "Id": 23,
//     "Firstname": "Griffin"
// }

//---Arrow function with explicit return---//

const expObj = () => {
    return {
        title: "ASIAN",
        Id: 23,
        Firstname: "RUBY"
    }
}

const createObj = expObj()

console.log(createObj)

//{
//     "title": "ASIAN",
//     "Id": 23,
//     "Firstname": "RUBY"
// }

//----Arrow function with implicit return ----//

const impObj = () => ({
        title: "IMPOSTER",
        Id: 23,
        Firstname: "PRANA"
    })

const obj= impObj()

console.log(obj)

//{
//     "title": "IMPOSTER",
//     "Id": 23,
//     "Firstname": "PRANA"
// }