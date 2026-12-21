const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/Customers.html', { root: __dirname });
});

app.get('/api/books', async (req, res) => {
  console.log('Attempting to get all books');

  const { data, error } = await supabase.from('books').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/api/books', async (req, res) => {
  console.log('Attempting to add Book');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const title = req.body.title;
  const author = req.body.author;
  const coverId = req.body.cover_id;
  const year = req.body.first_publish_year;

  if (!title) {
    res.statusCode = 400;
    res.json({
      message: 'A book title is required',
    });
    return;
  }

  const { data, error } = await supabase
    .from('books')
    .insert([
      {
        title: title,
        author: author,
        cover_id: coverId,
        first_publish_year: year
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/api/search', async (req, res) => {
  try {
    const query = req.query.query;
    const type = req.query.type;

    if (!query) {
      return res.status(400).json({
        message: 'Search term is required'
      });
    }

    let parameter = 'q';

    if (type === 'title') {
      parameter = 'title';
    } else if (type === 'author') {
      parameter = 'author';
    }

    const url = `https://openlibrary.org/search.json?${parameter}=${encodeURIComponent(query)}&limit=20`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Open Library request failed');
    }

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: 'An error occurred while searching for books'
    });
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
