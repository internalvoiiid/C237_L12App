// Import required modules
const express = require('express');

// Create an Express application
const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse request bodies
app.use(express.urlencoded({ extended: true }));

// Declare any necessary variables or in-memory data structures here
let travels = [];

// TASK: Define appropriate routes below
// ---------------------------------------------------

//Define a route to render the index page

app.get("/", (req, res) => {
    const totalDistance = travels.reduce(
        (total, item) => total + Number(item.distance),
        0
    );

    res.render("index", { totalDistance });
});
// ---------------------------------------------------
app.get("/adding", (req, res) => {
    res.render("adding");
});

app.post("/adding", (req, res) => {
    const { method, distance } = req.body;

    travels.push({
        method,
        distance
    });

    res.redirect("/view");
});

app.get("/view", (req, res) => {
    res.render("view", { travels });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});