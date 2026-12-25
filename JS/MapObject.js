
//-----------------------------set the value---------------------------------//

const map = new Map();

const arr= ['drink']
const obj = {id:1,name:'lap'}
const obj2 = {}
map.set('id', 1)
map.set('item', 'Idly')
map.set('sidedish', 'chutney')
map.set(1, 'num')
map.set(true, "boolean")
map.set(obj2, "Hello");
map.set(obj,arr )

 console.log(map)

//----------------------get the value-------------------------------------//

console.log(map.get(obj2))    // Hello

console.log(map.get(obj))    //["drink"]    

const getvalues = map.get('sidedish')
console.log(getvalues)          //chutney

//---------------------get the size--------------------------------------//

 const getsize = map.size
 console.log(getsize)         //7


//-------------------------------has()----------------------------------//

 console.log(map.has('Idly'))  //False
 console.log(map.has('item'))   //true

//-------------------------clear()------------------------------------//

const map1 = new Map()
map1.set('id', 1)
map1.set('item', 'Idly')
map1.set('sidedish', 'chutney')
console.log(map1)
map1.clear()
console.log(map1)

//-------------------Entries without destructuring--------------------//

for(let mp of map.entries()){
    console.log(mp) 
}
//['id',1]
//['item','Idly']
//['sidedish','chutney']


for(let mp of map.entries()){
    console.log(mp[0],mp[1])
}
// id 1
// item Idly
// sidedish chutney


//-------------------------destructing--------------------------------//

for(let [mk,mv] of map.entries()){
    console.log(mk,mv)
}

// id 1
// item Idly
// sidedish chutney


//---------------------------------map--------------------------------//


map.forEach(mp =>  console.log(mp))   ////   provides only the property value
// 1
// Idly
// chutney


//---------------------------------entries()-----------------------------------------//

console.log(map.entries())   //[{'id' => 1, 'item' => 'Idly' , 'sidedish' => 'chutney', 1 => 'num' }]
// [{key:value},{key:value},{key:value}]


console.log(Array.from(map.entries()))  // [['id',1],['item','Idly'],['sidedish','chutney']]


//-----------------------------keys()-----------------------------------------------//


console.log(map.keys())   //['id','item','sidedish']  //[Map Iterator] { "id", "item", "sidedish" }

console.log(Array.from(map.keys()))   // ["id","item","sidedish"]
//for...of works with both iterables (including Map iterators) and arrays. 
// Converting an iterator into an array is not necessary just to loop through it.
//  but You cannot directly use .map() or .filter() on map.keys() because map.keys() returns a Map Iterator, not an Array.


//--------------------------------values()---------------------------------//


console.log(map.values()) //[Map Iterator] { 1, "Idly", "chutney" }   //[1, 'Idly', 'chutney']

console.log(Array.from(map.values()))  // [1,"Idly","chutney","num","boolean","Hello",["drink"]]

const remove = map.delete('item')

console.log(map)