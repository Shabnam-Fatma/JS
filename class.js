class Book {
  constructor(author, title) {
    this.author = author;
    this.title = title;
  }
  getDetails() {
    return (
      "The Title of this book is " +
      this.title +
      " and the author of the book is " +
      this.author
    );
  }
}

let authorName = new Book("Shabnam", "Story of my life");
console.log(authorName.getDetails());
