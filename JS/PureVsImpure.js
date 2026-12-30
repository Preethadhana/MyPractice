//Pure Function 
//Example 1

function multiply(a,b){
    return  a*b
}

const result = multiply(10,5)
const result1 = multiply(10,5)

console.log(result)
console.log(result1)


//Example2 (This is the best approach)

const foodList = ['Idly','Dosa','Chapathi']

function addFoods(food){
    return [...foodList,food]
}

const addedItems = addFoods("puri")
const addedItems1 = addFoods("puri")
console.log(addedItems)                 //["Idly","Dosa","Chapathi","puri"]
console.log(addedItems1)                 //["Idly","Dosa","Chapathi","puri"]
console.log(addedItems === addedItems1)    //False




//Impure Function (This is not a correct approach)

const foodItem = ['Idly', 'Dosa', 'Chapathi'];

function addFoods(food) {
    foodItem.push(food);
    return foodItem;
}

const res = addFoods("puri");
const res1 = addFoods("puri");

console.log(res);              //["Idly","Dosa","Chapathi","puri","puri"]
console.log(res1);             ////["Idly","Dosa","Chapathi","puri","puri"]
console.log(res === res1);     //True


// Same content doesn't mean same reference.
//  push() modifies the original array.
// Spread syntax creates a new array.
// Your above example is impure because it modifies external state, 
//   even though both console outputs look identical.