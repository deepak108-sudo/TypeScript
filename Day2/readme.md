## Type inference
It refers to the ability of the typescript compiler to automatically determine the type of a variable based on the value assigned to it.

-> This specify that even if you do not explicitly specify a type, Typescript can infer the most appropriate type and apply it.

* If you do not annotate himself then it respect with the value which i assigned first.

### Types
any: Any type i can assign.
By default we got can use any types.

<!-- Any -->
let value:any =42;

Represents any type of value. When a variable has the any type, it can be assigned any value, and no type checking is done.

<!-- unknown -->
The any and unknown types in typescript are both used to represent values of any type.

The unknown type is safer than any because **you cannot perform operations on an unknown value** without first narrowing its type through type checks.

### Compile time interpreter (Two Phase)
**C++**
first compile from high level ---> machine code
machine code -----> cpu
It convert whole file to machine code at once. then this machine code will be given to cpu.

During compilation Checks
* The same value as type
* not have syntax error

**javascript**
It is interpreted means start the code to execute line by line.

* that why **cpp is fast that js because in js bcoz it executes line by line**. and cpp convert whole machine code to cpu


## JIT (just in time)
Combination of compile time and interpreted.

How they fasten the execution so fast.
Phli baar me wo ek ek kar ke convert krwa rha hoga and execute krwa rha h. 
* First time it can take time after then it does not take time.
-> It consistently record that which function is running repeadtly it use the converted machine code. it does not need to convert again.

-> Means it storing first time and again using this same machine code. if used again and again.

#### Platform independent vs platform dependent
machine code is generated different in different operating system.
-> Means machine code generated on window will not work in macos

***Then why we can not give the whole code?***
It become slow mean two step process.

That why js is platform independent.

***Typescipt in which categories***
We are not converting the typescipt code to either machine code nor not bytecode .**We are converting it into another language that why we called it as transpiler**

* It only convert from one language to another. so being compiler is not correct.



