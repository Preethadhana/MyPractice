//------------------------Array destructin----------------------//

const subject = [80,55,7,43]

const [A,B,c,d] = [80,55,7,43]

console.log(A,B,c,d)   //80 55 7 43

//-------------------Handling undefined element----------------//

const [physics,chemis,math] = [80,55]

console.log(physics,chemis,math)  //80 55 undefined

//-------------------Skipping element------------------------//

const [phy, ,  maths] = [20, 55, 89]

console.log(phy,maths)    // 20 89

//-----------------------discarding extra element----------------//

const [phy1, chem] = [55, 67, 89];

console.log(phy1, chem); // 55, 67

//----------------------------default element---------------------//

const [nam = 'Ruby']  =  []

console.log(nam)   // Ruby

const [nam1 = "Ruby"] = ["Griffin"];

console.log(nam1); //Griffin

//-----------------------------rest syntax-------------------------//

const [onee, twoo, three, ...remaining] = [10, 20, 30, 40, 50, 60];

console.log(onee, twoo, three); //10  20  30

console.log(remaining); //[40,50,60]

//-----------------------------swapping variable---------------------//

let a = 30;

let b = 80;

[a, b] = [b, a];

console.log(a, b); //80  30

//--------------------------------nested array destructing----------------//


const [one, two, threefour, five, six] = [10, 20, [30, 40], 50, 60];

console.log (one,two,threefour,five,six)  //10 20 (2) [30, 40] 50 60

const [one1, two1, three1, four1, five1, six1] = [10, 20, [30, 40], 50, 60];

console.log(one1,two1,three1,four1,five1,six1)  // 10 20 (2) [30, 40] 50 60 undefined

const [one2, two2,[three2, four2], five2, six2] = [10, 20, [30, 40], 50, 60];

console.log(one2,two2,three2,four2,five2,six2)  //10 20 30 40 50 60


//--================Array Destructing in Function--------------------------//


function getName(){
    return ['preetha','griffin']
}


const value = getName()

console.log(value)    //["preetha","griffin"]


const [fn,ln] = getName()

console.log(fn,ln)     //preetha griffin


//------------------On loops --------------------------------------------//


const innerArray = [
    [1,'one'],[2,'two'],[3,'three']
]

for(let inner of innerArray){
    console.log(inner)
}

//(2) [1, 'one']
//(2) [2, 'two']
//(2) [3, 'three']

for(let [item1,item2] of innerArray){
    console.log(item1,item2)
}

// 1 'one'
// 2 'two'
// 3 'three'

