

 const daily1 = new Set(['execise', 'breakfast',  'work', 'lunch', 'work', 'snacks', 'work', 'dinner' ])

console.log(daily1)
// [
//     "execise",
//     "breakfast",
//     "work",
//     "lunch",
//     "snacks",
//     "dinner"
// ]


const daily2 = new Set('execise', 'breakfast',  'work', 'lunch', 'work', 'snacks', 'work', 'dinner' )

console.log(daily2)

//new Set(["e","x","c","i","s"])


//-------------------------------add()---------------------------------//

const daily = new Set();

const schedule = ['execise', 'breakfast',  'work', 'lunch', 'work', 'snacks', 'work', 'dinner' ]

daily.add(schedule) 
//it means 
// const mySet = new Set([
//     [
//         "execise, breakfast, work, lunch, work, snacks, work, dinner"
//     ]
// ]);

console.log(daily)
//[['execise', 'breakfast', 'work', 'lunch', 'work', 'snacks', 'work', 'dinner']]


///--------------------------has()------------------------------------//

console.log(daily1.has('work'))  //True

console.log(daily1.has('play'))   //false


//-----------------------------entries()------------------------------//

console.log(daily1.entries())

// SetIterator {'execise' => 'execise', 'breakfast' => 'breakfast', 'work' => 'work', 'lunch' => 'lunch', 'snacks' => 'snacks', …}
// [[Entries]]
// 0: {"execise" => "execise"}
// 1: {"breakfast" => "breakfast"}
// 2: {"work" => "work"}
// 3: {"lunch" => "lunch"}
// 4: {"snacks" => "snacks"}
// 5: {"dinner" => "dinner"}

//---------------------------key()-------------------------------------//

console.log(daily1.keys())

// SetIterator {'execise', 'breakfast', 'work', 'lunch', 'snacks', …}
// [[Entries]]
// 0: "execise"
// 1: "breakfast"
// 2: "work"
// 3: "lunch"
// 4: "snacks"
// 5: "dinner"


//----------------------------value()------------------------------------//

console.log(daily1.values())

// SetIterator {'execise', 'breakfast', 'work', 'lunch', 'snacks', …}
// [[Entries]]
// 0: "execise"
// 1: "breakfast"
// 2: "work"
// 3: "lunch"
// 4: "snacks"
// 5: "dinner"

//-----------------------------delete()-----------------------------------//

daily1.delete('dinner')

console.log(daily1)

//-----------------------------clear()-----------------------------------//

daily2.clear()

console.log(daily2)

// Set(0) {size: 0}
// [[Entries]]
// No properties


//---------------------------foreach--------------------------------------/

daily1.forEach(ds => console.log(ds))

// execise
// breakfast
// work
// lunch
// snacks