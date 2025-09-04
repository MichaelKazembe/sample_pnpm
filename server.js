/* ******************************************
 * This is the application server
 * ******************************************/

const express = require("express"); // imports the express package

const app = express(); // creates an instance of an Express application

/* ******************************************
 * Default GET route
 * ***************************************** */

app.get("/", (req, res) => {
  res.send("Welcome Michael!");
});

/* ******************************************
 * Server host name and port
 * ***************************************** */
const HOST = "localhost"; // sets the host to localhost
const PORT = 3000; // sets the port to 3000

/* ***********************
 * Log statement to confirm server operation
 * *********************** */

app.listen(PORT, () => {
  console.log(`trial app listening on ${HOST}:${PORT}`);
}); // Binds the application to a port & hostname
// and starts listening for incoming HTTP requests
