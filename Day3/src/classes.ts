class Person{
    name:string;
    age:number;

    constructor(n1:string,n2:number){
        this.name=n1;
        this.age=n2;
    }
}

const obj1=new Person("Rohit",20);
const obj2=new Person("Nitin",23);

console.log(obj1);
console.log(obj2);


//Extend keyword
interface human{
    name:string,
    age:number
};

interface Teacher extends human{
    salary:number,
    subject:string
}

const obj3:Teacher={
    name:"Rohit",
    age:23,
    salary:230000,
    subject:"soft computing"
}
