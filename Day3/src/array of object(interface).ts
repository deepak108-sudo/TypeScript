//Array of objects
interface people {
  name: string;
  age: number;
}

interface Manager {
  salary: number;
  status: number;
}

const arr: (people | Manager)[] = [
  { name: "Rohit", age: 23 },
  { name: "Hemja", age: 34 },
  { salary: 25000, status: 2365 },
];

//-----------Function in TS-------------
function greet(a: number): number {
  console.log(a);
  return a + 5;
}

console.log(greet(10));

//---------------2-----------------------
function meet(msg: string, val: number) {
  console.log(msg, val);
}

meet("Anu", 4);


//---------Default parameter-----------
function be(msg:string="Jit"){
    console.log(msg);
}

be();
be("Hema malini");


//-----------Optional Parameter-----------
function Gate(name?:string):void{
    console.log(name || "The diary of ceo");
}

Gate();
Gate("Ubermench"); 


//--------------Arrow Function-----------
const sum=(a:number,b:number):number=>{
    return a+b;
}

console.log(sum(2,3));



//-------------Callback function--------------
function placeOrder(order:number,callback: (amt:number)=>void):void{
  const amount:number=order+10;
  callback(amount);
}

placeOrder(10,(amount)=>{
  console.log(amount);
})


//----------Rest Parameter----------------
function total(...arr:number[]){
  let ans:number=0;
  arr.forEach((val)=> ans+=val);
  console.log(ans);
}


total(2,3,4,5,6,8);