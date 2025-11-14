/*Instructions
Scenario:
You are tasked with designing a library management system. The library
lends out various types of items such as books, DVDs, and magazines. While
all items share some common properties (e.g., title, id, isAvailable), each
type has unique properties and behaviors. For example:
● Books have an author and a genre.
● DVDs have a director and duration.
● Magazines have an issueNumber and publisher.

Tasks
1. Step 1: Create a Base Class
○ Define a class LibraryItem to represent shared properties
(title, id, isAvailable) and methods (e.g., checkOut() and
returnItem()).
2. Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.
3. Step 3: Instantiate Objects
○ Create instances of each class and test the shared and unique
methods.
4. Step 4: Test the Inheritance
○ Use inherited methods like checkOut() and returnItem() to
manage the availability of items.
○ Test accessing and displaying unique properties of each child
class.*/

//Create a base class
class LibraryItem {
    constructor(title, id, isAvailable) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut() {
        if (this.isAvailable === true) {
            this.isAvailable = false; //this changes the status when the book is checked out
            console.log(`You have successfully checked out "${this.title}". Please return "${this.title}" in 14 days.`);
        } else {
            console.log(`We are sorry. "${this.title}" is not currently available for check out.`);
        }
    }

    returnItem() {
        if (this.isAvailable === false) {
            this.isAvailable = true;//changes status back to available when book is returned
            console.log(`"${this.title}" has been returned. Thank you.`);
        } else {
            console.log(`"${this.title}" has either already been returned, or was never checked out.`);
        }
    }
}

//extend the base class
class Book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
}

class DVD extends LibraryItem {
    constructor(title, id, isAvailable, director, duration) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}

class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

//instantiate objects and test
const firstBook = new Book('The Women', 123, true, 'Kristin Hannah', 'Historical Fiction');

const firstDVD = new DVD('Zootopia', 234, false, 'Byron Howard and Rich Moore', '1 hour 48 minutes');

const firstMagazine = new Magazine('People', 345, true, 76, 'People Inc');

console.log(`---Initial Status---`);
console.log(firstBook);
console.log(firstDVD);
console.log(firstMagazine);

//Test the inheritance
console.log(`---Testing check out methods---`);
firstBook.checkOut();
firstDVD.checkOut();
firstMagazine.checkOut();

console.log(`---Status after check out---`);
console.log(firstBook);//isAvailable changes to false
console.log(firstDVD);//isAvailable is still false
console.log(firstMagazine);//isAvailable changes to false

console.log(`---Testing the return method---`);
firstBook.returnItem();
firstDVD.returnItem();
firstMagazine.returnItem();

console.log(`---Status after return---`);
console.log(firstBook);//isAvailable changes to true
console.log(firstDVD);//isAvailable changes to true
console.log(firstMagazine);//isAvailable changes to true

//Test accessing and displaying unique properties of each child class.
console.log(`---Accessing and displaying unique properties of each child class---`)
console.log(firstBook.author);
console.log(firstDVD.duration);
console.log(firstMagazine.publisher);