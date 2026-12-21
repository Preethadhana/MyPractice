const person = {
    firstName: "Preetha",
    lastName: "Griffin",
    parents: {
        grandfather:"Dravid",
        grandmother: "Ruby",
        age: 29,
    },    
    fullname(){
        return `${this.firstName} ${this.lastName}`
    }
}

const {grandfather: thatha ,grandmother,age = 30} = person.parents

console.log(thatha , grandmother ,age)   //  Dravid Ruby 29




const {firstName, lastName ,...rest} = person

console.log(firstName,lastName )      // Preetha Griffin

console.log(rest)

// {
//     "parents": {
//         "grandfather": "Dravid",
//         "grandmother": "Ruby",
//         "age": 29
//      fullname()
//     }
// }


console.log(rest.fullname())   // undefined undefined 

console.log(rest.fullname.call(person))  //	Executes the function with this referring to person
                                         //  Preetha Griffin