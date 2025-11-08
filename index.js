require("dotenv").config({
  path: `.env.${process.env.NODE_ENV || "development"}`,
});
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const path = require("path");

const todosRoutes = require("./routes/todos");

const app = express();

// set pub as template engine
app.set("view engine", "pug");

// Third party Middleware to enhance security of express application
app.use(helmet());

// Third party Middleware to log http request
// set morgan middleware according to environment
if (app.get("env") === "development") {
  app.use(morgan("dev"));
  console.log("Morgan Added");
}

// Custom Middleware to log http request
// app.use((req, res, next) => {
//   console.log(`${req.method} ${req.url} at ${new Date().toISOString()}`);
//   next();
// });

// Inbuilt Middleware to parse json
app.use(express.json());

// Inbuilt Middleware to serve static files
app.use("/profile", express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("template", {
    title: "Home Page",
    heading: "Welcome",
    content: "This is Home route",
  });
});

app.use("/api/todos", todosRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server started listening on port ${PORT}`);
});
