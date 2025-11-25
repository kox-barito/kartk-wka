let books = [
    { title: "Władca Pierścieni", author: "J.R.R. Tolkien", year: 1954, available: true, rating: 5 },
    { title: "1984", author: "George Orwell", year: 1949, available: false, rating: 4 },
    { title: "Hobbit", author: "J.R.R. Tolkien", year: 1937, available: true, rating: 5 },
    { title: "Folwark zwierzęcy", author: "George Orwell", year: 1945, available: true, rating: 4 },
    { title: "Duma i uprzedzenie", author: "Jane Austen", year: 1813, available: false, rating: 4 },
    { title: "Harry Potter", author: "J.K. Rowling", year: 1997, available: true, rating: 5 },
    { title: "Miasteczko Twin Peaks", author: "Mark Frost", year: 1990, available: true, rating: 3 }
];
for(let buk of books) {
    console.log(`Tytul: ${buk.title}, Autor: ${buk.author}`);
    if (books.available === true) {
        console.log(buk);
    }
}

let a=0, b=0;
for(let i = 0; i < books.length; i++) {
    if(books[i].available === true){
        a++
    }
    else{
        b++
    }
}
console.log();
console.log("Dostepne ksiazki: "+a);
console.log("Niedostepne ksiazki: "+b)
