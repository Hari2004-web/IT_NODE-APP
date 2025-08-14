const express = require('express');
const bodyParser = require('body-parser');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();
app.use(bodyParser.json());

app.use('/employees', employeeRoutes);

app.listen(3000, () => console.log("Server running on  http://localhost:3000"));
