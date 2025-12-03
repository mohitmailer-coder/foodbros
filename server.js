const express = require('express');
const app = express();
app.use(express.json());

let orders = [];

app.post('/order', (req, res) => {
    orders.push(req.body);
    res.send('Order received');
});

app.listen(3000, () => console.log('Server running on port 3000'));