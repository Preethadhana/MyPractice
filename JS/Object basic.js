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


