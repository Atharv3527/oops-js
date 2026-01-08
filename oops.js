// oops.js

/*add kitabbe 
kitabbe issue
kitabbe return 
kitabee padhi
list of all books
*/

class Library {
  constructor() {
    this.books = []; //saari books ka record yaha par hai
  }
  addBooks(bookS) {
    this.books.push(...bookS); //Destructuring
    }
    listAllBooks () {
        this.books.forEach(function (book,index) {
            console.log(`${index+1}) ${ book.name } by ${ book.author }`);
            
        });
    }
}

class Book{
    constructor(name, isbn, price, author) {
        this.name = name;
        this.isbn = isbn;
        this.price = price;
        this.author = author;
        this.readStatus = false;
    }
    info () {
        console.log(`${this.readStatus ? "✅":"❌"} ${this.name} is written by ${this.author} and you have ${this.readStatus ? "read it" : "not read this book"} and is available at amazon and price is ${this.price}`);
    }

    changeReadStatus () {
        this.readStatus = !this.readStatus;
    }
}

let jhansiLibrary = new Library();

let book1 = new Book("Wealth is Life","2rgdkhkhks",120,"Atharv Waykar");
let book2 = new Book("Adventure","89chushcaisacac",1000,"Harish Gupta");
let book3 = new Book("81", "2rbfhua7sfgafsf", 120, "Kartik");

// jhansiLibrary.addBook(book1);
// jhansiLibrary.addBook(book2);
// jhansiLibrary.addBook(book3);


jhansiLibrary.addBooks([book1,book2,book3]);
