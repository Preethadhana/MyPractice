const obj = {
    id: 1,
    item: "Chappati",
    sidedish: "chenna",
    1 : false
}

console.log(obj.item)     // Chappati
console.log(obj['item'])   // Chappati


const item = "item";
console.log(obj[item]);   // Chappati
//  Access property dynamically using a variable

const a = [{id: 1},{nam: 'pree'}, {age:23}]
console.log(a[1].nam)


const person = {
    firstName: "Preetha",
    lastName: "Dhana",
    fullname(){
        return `${this.firstName} ${this.lastName}`
    }
}

const person1 = {
    age: 50,
    address: "I live in Chennai",
}


const objCopied = Object.assign(person1,person)    // old method

const copied = {...person,...person1}    //ES6

delete person1.age

console.log("merged", person1 )

document.getElementById("result").innerHTML = person.fullname()


