interface Book {
    readonly bid: number
    bookname: string
    author_email?: string
}


let b1 : Book = {
    bid: 33,
    bookname: "Learning JS",
    author_email: "arman@gmail.com"
}
let b2 : Book = {
    bid: 36,
    bookname: "Learning TypeScrip",
}

console.log(b1);
console.log(b2);

b1.bookname = "JavaScript Made Easy"

console.log(b1)


// b2.price = 340; //error
b2.author_email = "moin@gmail.com"
console.log(b1)

// b1.bid = 57; // error