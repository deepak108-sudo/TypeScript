//-------------Non-Primitive (Object)---------
let obj1:{      //Inline type declaration
    name: string,
    age: number,
    gender: string
}={
    name:"Rohit Kumar",
    age:20,
    gender:"female"
}

console.log(obj1);

let person: {name:string, age: number, address:string}



//-------------We can declare individually(type)-------------
type customer={
    name: string,
    age: number,
    id: string
}

let c1: customer={
    name:"Ronny",
    age:23,
    id:"1"
}

console.log(c1);

//---------interface------------
interface admin{
    name: string,
    age: number,
}

interface admin{
    id: string
}

let admin: admin={
    id: "23",
    name: "Deepak",
    age: 21
}