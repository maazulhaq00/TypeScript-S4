let name : string = "Maaz Ul Haq";
let age : number = 13;
let marks : number[] = [33, 55, 16]
// age = "Thirteen" // error

// any

let email : any = "maaz@gamil.com"
email = null;
email = 12;
let array1 : any[] = [33, true, "maaz"]

// multiple datatypes

let isStudent : string | boolean;

isStudent = "Mubeen";
isStudent = false;

let array2 : any[] = [33, true, "maaz"]

// isStudent = 13 // error


// interfaces


// let student1 : { name: string, age: number } = {
//     name: "Zakariya",
//     age: 16
// }

interface Student {
    name: string, 
    age: number
}

let student1 : Student = {
    name: "Zakariya",
    age: 16
}

let student2 : Student = {
    name: "Shakir",
    age: 19
}

let student3 : Student = {
    name: "Shahzaib",
    age:20
}