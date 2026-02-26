const library = [];

class Book
{
    constructor (id, title, author, pages, readStatus, year)
    {
        this.id = id;
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.readStatus = readStatus;
        this.year = year;
    }
    
}

//
const addBookBtn = document.querySelector(".add-book-btn");
const addBookDialogue = document.querySelector(".add-book-dialogue");
const closeDialogueBtn = document.querySelector(".close-dialogue-btn");
const newBookBtn = document.querySelector(".new-book-btn");

const libraryContainer = document.querySelector(".library-container");
//book card dom
const bookTitleInput = document.querySelector("#bookTitle");
const bookAuthorInput = document.querySelector("#bookAuthor");
const bookYearWrittenInput = document.querySelector("#bookYearWritten");
const bookPagesInput = document.querySelector("#bookPages");
const bookReadStatusInput = document.querySelector(".set-read-status");

function createBookOnDOM(id, title, author, pages, readStatus, year)
{
    const bookCard_div = document.createElement("div");
    bookCard_div.classList.add("book-card");
    bookCard_div.setAttribute("data-index-number", id);

    //book info container
    const bookInfoContainer_div = document.createElement("div");
    bookInfoContainer_div.classList.add("book-info-container");

    const title_p = document.createElement("p");
    title_p.setAttribute("id", "title");
    title_p.textContent = title;
    bookInfoContainer_div.appendChild(title_p);
    bookCard_div.appendChild(bookInfoContainer_div);

    const authorContainer_div = document.createElement("div");
    authorContainer_div.classList.add("author-container");

    const by_p = document.createElement("p");
    by_p.textContent = "by";
    authorContainer_div.appendChild(by_p);
    const author_p = document.createElement("p");
    author_p.setAttribute("id", "author");
    author_p.textContent = author;
    authorContainer_div.appendChild(author_p);
    bookInfoContainer_div.appendChild(authorContainer_div);

    const year_p = document.createElement("p");
    year_p.setAttribute("id", "year");
    year_p.textContent = year;
    bookInfoContainer_div.appendChild(year_p);

    const pagesContainer_div = document.createElement("div");
    pagesContainer_div.classList.add("pages-container");
    const pages_p = document.createElement("p");
    pages_p.setAttribute("id", "pages");
    pages_p.textContent = pages;
    pagesContainer_div.appendChild(pages_p);
    const pagesLabel_p = document.createElement("p");
    pagesLabel_p.textContent = "pages";
    pagesContainer_div.appendChild(pagesLabel_p);
    bookInfoContainer_div.appendChild(pagesContainer_div);
    
    const changeReadStatus_select = document.createElement("select");
    changeReadStatus_select.setAttribute("id", "read-status");
    const notStarted_option = document.createElement("option");
    notStarted_option.setAttribute("value", "not-started");
    notStarted_option.textContent = "not started";
    const inProgress_option = document.createElement("option");
    inProgress_option.setAttribute("value", "in-progress");
    inProgress_option.textContent = "in progress";
    const finished_option = document.createElement("option");
    finished_option.setAttribute("value", "finished");
    finished_option.textContent = "finished";
    changeReadStatus_select.appendChild(notStarted_option);
    changeReadStatus_select.appendChild(inProgress_option);
    changeReadStatus_select.appendChild(finished_option);
    changeReadStatus_select.value = readStatus;

    
    changeReadStatus_select.classList.add("change-read-status-select");
    bookInfoContainer_div.appendChild(changeReadStatus_select);
    bookCard_div.appendChild(bookInfoContainer_div);
    changeReadStatus_select.addEventListener("change", (e) =>
    {
        // if (e.target.value === "not-started")
        // {
        //     console.log("color changed");
        //     e.target.style.color = "#247BF7";
        // }
        // else if (e.target.value === "in-progress")
        // {
        //     console.log("color changed");
        //     e.target.style.color = "#f8d86e";
        // }
        // else if (e.target.value === "finished")
        // {
        //     console.log("color changed");
        //     e.target.style.color = "#49966B";
        // }
        changeReadStatus(id, e.target.value);
        displayBooks();
    })

    //controls container
    const bookControlsContainer_div = document.createElement("div");
    bookControlsContainer_div.classList.add("book-controls-container");

    const deleteBook_button = document.createElement("button");
    deleteBook_button.classList.add("delete-book-btn");
    deleteBook_button.textContent = "delete";
    bookControlsContainer_div.appendChild(deleteBook_button);
    deleteBook_button.addEventListener("click", () =>
    {
        deleteBook(id);
        displayBooks();
    })

    bookCard_div.appendChild(bookControlsContainer_div);

    libraryContainer.appendChild(bookCard_div);

}

function changeReadStatus(id, value)
{
    for (let i = 0; i < library.length; i++)
    {
        if (library[i].id === id)
        {
            library[i].readStatus = value;
        }
    }
}

function getReadStatusFromSelectValue(value)
{
    if (value === "not-started") return "not-started";
    if (value === "in-progress") return "in progress";
    if (value === "finished") return "finished";
    return "error";
}

function addBookToLibrary(id, title, author, pages, readStatus, year)
{
    const book = new Book(id, title, author, pages, readStatus, year);
    library.push(book);
}


function displayBooks()
{
    clearLibraryDOM();
    for (let i = 0; i < library.length; i++)
    {
        createBookOnDOM(library[i].id, library[i].title, library[i].author, library[i].pages, library[i].readStatus, library[i].year);
    }
}

function clearLibraryDOM()
{
    while(libraryContainer.firstChild !== null)
    {
        libraryContainer.firstChild.remove();
    }
}


function deleteBook(bookId)
{
    for (let i = 0; i < library.length; i++)
    {
        if (library[i].id === bookId)
        {
            library.splice(i, 1);
            libraryContainer.children[i].remove();
        }
    }
}

newBookBtn.addEventListener("click", () =>
{
    addBookDialogue.showModal();
});

closeDialogueBtn.addEventListener("click", () =>
{
    addBookDialogue.close();
});

addBookBtn.addEventListener("click", (event) =>
{
    event.preventDefault();
    const id = crypto.randomUUID();
    addBookToLibrary(id, bookTitleInput.value, bookAuthorInput.value, bookPagesInput.value, bookReadStatusInput.value, bookYearWrittenInput.value);
    displayBooks();
});


