# Book Finder API Documentation

## Overview

Book Finder uses three backend API endpoints to search for books, save books, and retrieve saved books. The backend communicates with Open Library and Supabase.

**Local Base URL:** `http://localhost:3000`

## 1. Search Books

- **Method:** GET
- **Endpoint:** `/api/search`
- **Purpose:** Retrieves book information from the Open Library API.

### Request Parameters

| Parameter | Description |
|---|---|
| query | Book title, author, or keyword |
| type | Search type: title, author, or keyword |

### Example Request

`GET /api/search?type=keyword&query=Harry%20Potter`

### Response

Returns JSON containing matching books, including titles, authors, cover IDs, and publication years when available.

## 2. Retrieve Saved Books

- **Method:** GET
- **Endpoint:** `/api/books`
- **Purpose:** Retrieves saved books from the Supabase database.

### Request Parameters

None required.

### Response

Returns saved book records in JSON format.

## 3. Save a Book

- **Method:** POST
- **Endpoint:** `/api/books`
- **Purpose:** Adds a selected book to the Supabase database.
- **Content-Type:** application/json

### Request Body

| Field | Data Type | Description |
|---|---|---|
| title | String | Book title |
| author | String | Book author |
| cover_id | Integer or null | Open Library cover identifier |
| first_publish_year | Integer or null | Original publication year |

### Response

Returns a JSON response indicating whether the book was successfully saved.

## Security

Supabase credentials are stored in environment variables on the backend. 

## External Services

- Open Library: https://openlibrary.org/
- Supabase: https://supabase.com/