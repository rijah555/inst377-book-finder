# Book Finder

## Project Description

Book Finder is a web application that enables users to search for books by title, author, or keyword. Users can also save books they are interested in reading.

## Browsers Supported

This application is for desktop browsers including Google Chrome, Safari, Firefox and Microsoft Edge. Google Chrome is recommended for voice search because speech recognition support varies by browser.

[Developer Manual](#developer-manual) 

## Developer Manual


### Installation

1. Install Node.js and Git.
2. Clone the project repository:

   `git clone https://github.com/rijah555/inst377-book-finder.git`

3. Navigate to the project folder:

   `cd inst377-book-finder`

4. Install the required dependencies:

   `npm install`

### Environment Configuration

Create a `.env` file in the root directory of the project with the following environment variables:

```text
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

Replace placeholder values with your Supabase credentials. 

### Running the Application

Start application by running:

`node index.js`

Open a web browser and navigate to:

`http://localhost:3000`

### Technologies Used

- Node.js – Backend runtime environment.
- Express.js – Backend server and API endpoints.
- Supabase – Database for storing and retrieving saved books.
- Open Library API – Provides book search results and publication information.
- Chart.js – Displays publication year data.
- Annyang – Provides voice search functionality.
- HTML, CSS, and JavaScript – Frontend design and functionality.
- Vercel – Deployment and hosting platform.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/search` | Searches for books using the Open Library API. |
| GET | `/api/books` | Retrieves saved books from Supabase. |
| POST | `/api/books` | Saves a selected book to Supabase. |

### Known Limitations

- The reading list is shared between users.
- Voice search depends on browser compatibility and microphone permissions.
- Book information may be incomplete depending on the data available through Open Library.
- The same book may be saved multiple times.

### Future Development

- Add individual user accounts and personalized reading lists.
- Allow users to remove books from their reading lists.
- Prevent duplicate books from being saved.
- Improve search filters and sorting options.
- Improve error handling and mobile responsiveness.