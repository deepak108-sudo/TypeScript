class is a blueprint.
You can learn later it is not used in real project heavily so i am leaving it.

## Generics
Generics in ts allow us to create reusable and type-safe components by working with a variable type instead of fixed one


```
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
```