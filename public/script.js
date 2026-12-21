function turnOnAudio() {
    if (window.annyang) {
        annyang.start();
    } else {
        alert("Sorry, voice search isn't supported on this browser.");
    }
}

function turnOffAudio() {
    if (window.annyang) {
        annyang.abort();
    }
}

if (window.annyang && document.querySelector("#bookSearch")) {
    annyang.addCommands({
        'search for *book': function (book) {
            document.querySelector("#bookSearch").value = book;
            document.querySelector("#searchButton").click();
        }
    })
}

async function searchBooks() {
    const search = document.querySelector("#bookSearch").value.trim();

    if (search == "") {
        alert("Please enter a book title, author, or keyword here.");
        return;
    }

    try {
        const response = await fetch(
            "/api/search?type=keyword&query=" + encodeURIComponent(search)
        );

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const data = await response.json();
        const books = data.docs || [];

        const results = document.querySelector("#bookResults");
        results.replaceChildren();

        books.forEach(book => {
            const item = document.createElement("div");
            const title = document.createElement("h3");
            title.textContent = book.title;

            const details = document.createElement("p");
            details.textContent =
                (book.author_name || ["Unknown author"]).join(", ") +
                " | " + (book.first_publish_year || "Unknown year");

            const saveButton = document.createElement("button");
            saveButton.textContent = "Save Book";

            saveButton.addEventListener("click", async () => {
                try {
                    const response = await fetch("/api/books", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            title: book.title,
                            author: (book.author_name || ["Unknown"]).join(", "),
                            cover_id: book.cover_i || null,
                            first_publish_year: book.first_publish_year || null
                        })
                    });

                    if (!response.ok) {
                        throw new Error("Save failed");
                    }

                    saveButton.textContent = "Saved!";
                    saveButton.disabled = true;

                } catch (error) {
                    console.error(error);
                    alert("Unable to save book.");
                }
            });

            item.append(title, details, saveButton);
            results.appendChild(item);
        });

        showBookChart(books);

    } catch (error) {
        console.error(error);
        document.querySelector("#bookResults").innerText =
            "Unable to search for books.";
    }


}

if (document.querySelector("#searchButton")) {
    document.querySelector("#searchButton").addEventListener("click", searchBooks);
}

let bookChart;

function showBookChart(books) {
    let yearCounts = {};

    for (let i = 0; i < books.length; i++) {
        let year = books[i].first_publish_year;

        if (year) {
            yearCounts[year] = (yearCounts[year] || 0) + 1;
        }
    }

    if (bookChart) {
        bookChart.destroy();
    }

    bookChart = new Chart(document.querySelector("#bookChart"), {
        type: "bar",
        data: {
            labels: Object.keys(yearCounts),
            datasets: [{
                label: "Number of Books",
                data: Object.values(yearCounts),
                backgroundColor: "#527fa5"
            }]
        }
    });
}
async function loadSavedBooks() {
    const container = document.querySelector("#savedBooks");

    if (!container) {
        return;
    }

    try {
        const response = await fetch("/api/books");

        if (!response.ok) {
            throw new Error("Unable to retrieve books");
        }

        const books = await response.json();
        container.replaceChildren();

        if (books.length === 0) {
            container.textContent = "No saved books yet.";
            return;
        }

        books.forEach(book => {
            const item = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = book.title;

            const details = document.createElement("p");
            details.textContent =
                book.author + " | " +
                (book.first_publish_year || "Unknown year");

            item.append(title, details);
            container.appendChild(item);
        });

    } catch (error) {
        console.error(error);
        container.textContent = "Unable to load saved books.";
    }
}

loadSavedBooks();