// Import required modules
const express = require('express');
const fs = require('fs');
const bodyParser =require('body-parser')

const app = express();
const PORT = 5000;


app.use(bodyParser.json());



// GET all products
app.get('/products', (req, res) => {
  fs.readFile('./products.json', 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading products data' });
    const products = JSON.parse(data);
    res.json(products);
  });
});

// POST a new product
app.post('/products', (req, res) => {
  const { name, category, price, description } = req.body;

  // Validate input
  if (!name || !category || !price) {
    return res.status(400).json({ message: 'Name, category, and price are required' });
  }

  fs.readFile('./products.json', 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading product data' });
    const products = JSON.parse(data);

    const newProduct = {
      id: products.length + 1,
      name,
      category,
      price,
      description: description || ''
    };

    products.push(newProduct);

    fs.writeFile('./products.json', JSON.stringify(products, null, 2), (err) => {
      if (err) return res.status(500).json({ message: 'Error saving product' });
      res.status(201).json(newProduct);
    });
  });
});

// GET all subscriptions
app.get('/subscriptions', (req, res) => {
  fs.readFile('./subscription.json', 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading subscriptions data' });
    const subscriptions = JSON.parse(data);
    res.json(subscriptions);
  });
});

//  POST a new subscription
app.post('/subscriptions', (req, res) => {
  const { customerName, email, plan } = req.body;

  // Validate input
  if (!customerName || !email || !plan) {
    return res.status(400).json({ message: 'customerName, email, and plan are required' });
  }

  fs.readFile('./subscription.json', 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading subscription data' });
    const subscriptions = JSON.parse(data);

    const newSubscription = {
      id: subscriptions.length + 1,
      customerName,
      email,
      plan
    };

    subscriptions.push(newSubscription);

    fs.writeFile('./subscription.json', JSON.stringify(subscriptions, null, 2), (err) => {
      if (err) return res.status(500).json({ message: 'Error saving subscription' });
      res.status(201).json(newSubscription);
    });
  });
});


app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});

// Start the server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
