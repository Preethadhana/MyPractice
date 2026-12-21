//---------------- For Loop-----------------//


const foods = [
    {id:1 , item: 'Idly' , sidedish : 'chutney' },
     {id:2 , item: 'Dosa' , sidedish : 'Sambhar' },
     {id:3 , item: 'chappati' , sidedish : 'subji' },
     {id:4 , item: 'upma' , sidedish : 'sugar' },
]

for (let i = 0 ; i<=3 ; i++){
    console.log(foods[i].item)
}

//Idly
//Dosa
//chappati
//upma


// ---------------- For of loop------------------//


for (let food of foods){
    console.log(food.item)
}

//Idly
//Dosa
//chappati
//upma


//--------for in loop--------------//

for(let food in foods){
    console.log(foods[food].item)
}

//Idly
//Dosa
//chappati
//upma


//------------foreach------------//

foods.forEach(food  => console.log(food.item))

//Idly
//Dosa
//chappati
//upma


///---------------multi dimensional Array------------//

const [[a,b],[c,d],[e,f]] = [[1,2],[3,4],[5,6]]

console.log(a,b,c,d,e,f)   // 1 2 3 4 5 6

const matrix =  [[1,2],[3,4],[5,6]]

console.log(matrix.flat())     // [1,2,3,4,5,6]
   