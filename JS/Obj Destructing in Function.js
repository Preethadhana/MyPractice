const person = {
    firstName: "Preetha",
    lastName: "Griffin",
    parents: {
        grandfather:"Dravid",
        grandmother: "Ruby",
        age: 40,
    },    
    fullname(){
        return `${this.firstName} ${this.lastName}`
    }
}


// Normal way

function Display(personobject){
    return `My name is ${personobject.firstName} ${personobject.lastName} and My age is ${personobject.parents.age} `
}

const dataObj = Display(person)

console.log(dataObj)

//Using object destructing

function Display({firstName,lastName,parents: { age }}){
    return `My name is ${firstName} ${lastName} and My age is ${age}`
}

const dataObj1 = Display(person)

console.log(dataObj1)

//OR

function Display({firstName,lastName,parents}){
    return `My name is ${firstName} ${lastName} and My age is ${parents.age}`
}

const dataObj2 = Display(person)

console.log(dataObj2)


//Renaming the variable

function Display({firstName: fn,lastName: ln,parents}){
    return `My name is ${fn} ${ln} and My age is ${parents.age}`
}

const dataObj3 = Display(person)

console.log(dataObj3)


//default value

function Display({firstName: fn,lastName: ln,parents :{age= 10}}){
    return `My name is ${fn} ${ln} and My age is ${age}`
}

const dataObj4 = Display(person)

console.log(dataObj4)
