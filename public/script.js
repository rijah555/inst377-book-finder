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
        'search for *book': function(book) {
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

    document.querySelector("#bookResults").innerText =
        "You searched for: " + search;
}

if (document.querySelector("#searchButton")) {
    document.querySelector("#searchButton").addEventListener("click", searchBooks);
}

let bookChart;

function showBookChart(books) {
    let yearCounts = {};

    for (let i = 0; i < books.length; i++) {
        let year = books[i].year;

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