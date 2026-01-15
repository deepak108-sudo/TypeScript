//-----------------Before generic---------------
function value1(a:(number|string|number[])):(number|string|number[]){
    return a;
}



//-------------After generic------------------
//Generic no hard code T jasisa bhejenge waisa  return karega.
function value<T>(a:T):T{
    return a;
}

console.log(value<number>(10)); //We can skip or specify type
console.log(value("Deepak"));
console.log([10,20,30,40]);




//Generic in interface
interface Admin<T,U>{
    name:string,
    age:number,
    aadhar:T
    salary:U
}

const obj10:Admin<string,number>={
    name:"Rohit",
    age:20,
    // aadhar:123
    aadhar:"123",
    salary:100000
}
