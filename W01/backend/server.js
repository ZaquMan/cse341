/* ****************************
 * Starting point for the Node JS Server
 * CSE341 Week 01 Api Creation Project
 * ****************************/

/* *********************
 * Require Statements
 * ********************/

const express = require("express");
const app = express();
const apiRoute = require("./routes/apiRoute");
const bodyParser = require('body-parser');

/* *********************
 * Routes
 * ********************/
app.use(bodyParser.json())
	.use((req, res, next) => {
		res.setHeader('Access-Control-Allow-Origin', '*');
		next();
	});
app.use(apiRoute);

/* *********************
 * Local Server Information
 * ********************/
const port = 8080;
const host = 'localhost';

app.listen(port, () => {
	console.log(`app listening on ${host}:${port}`);
});