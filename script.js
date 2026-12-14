function addBook(){

    let bookName =
    document.getElementById("bookName").value;

    let genre =
    document.getElementById("genre").value;

    let progress =
    document.getElementById("progress").value;

    if(bookName==="" || progress===""){
        alert("Fill all fields");
        return;
    }

    let books =
    JSON.parse(localStorage.getItem("books"))
    || [];

    books.push({
        bookName,
        genre,
        progress
    });

    localStorage.setItem(
        "books",
        JSON.stringify(books)
    );

    showRecommendation(genre);

    displayBooks();

    document.getElementById("bookName").value="";
    document.getElementById("progress").value="";
}

function showRecommendation(genre){

    let text="";

    if(genre==="Technology"){
        text =
        "Recommended: Clean Code, Pragmatic Programmer";
    }

    else if(genre==="Cyber Security"){
        text =
        "Recommended: Cybersecurity Essentials, Hacking Art of Exploitation";
    }

    else if(genre==="Self Development"){
        text =
        "Recommended: Atomic Habits, Deep Work";
    }

    else{
        text =
        "Recommended: Harry Potter, The Hobbit";
    }

    document.getElementById(
    "recommendation").innerHTML=text;
}

function displayBooks(){

    let books =
    JSON.parse(localStorage.getItem("books"))
    || [];

    let output="";

    books.forEach((book,index)=>{

        output += `
        <div class="book">

            <h3>${book.bookName}</h3>

            <p>
            Genre:
            ${book.genre}
            </p>

            <p>
            Reading Progress:
            ${book.progress}%
            </p>

            <button onclick="deleteBook(${index})">
            Delete
            </button>

        </div>
        `;
    });

    document.getElementById("books")
    .innerHTML=output;
}

function deleteBook(index){

    let books =
    JSON.parse(localStorage.getItem("books"))
    || [];

    books.splice(index,1);

    localStorage.setItem(
        "books",
        JSON.stringify(books)
    );

    displayBooks();
}

displayBooks();