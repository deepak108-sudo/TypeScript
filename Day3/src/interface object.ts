//--------------"?" optional----------------
interface Person{
    name:string,
    age:number,
    gender: string
    aadhar?:string
}

//We can writ aadhar or not
const obj: Person={
    name:"Deepak Kumar",
    age:22,
    gender:"male",
}

//---------------Readonly, Partial, Required-------
interface Customer{
    name:string,
    age: number,
    gender?:string
}

const obj1 : Partial<Customer>  ={
    name:"Deepak Kumar",
    age: 22
}


//--------Readonly (No write on property)
let obj2 : Readonly<Customer>={
    name:"Jakarta",
    age:23,
    gender:"male"
}

//obj2.age=100; //We can write because we declare obj2 as Readonly
console.log(obj2);

//----------Required(All filled are required)--
const obj3 : Required<Customer>={
    name:"Deepak",
    age:23,
    gender:"male"   //Even if it was optional when we put "Required" it need gender
}
