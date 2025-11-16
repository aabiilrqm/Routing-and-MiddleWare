const express = require("express");
const path = require("path");
const bookRoutes = require("./routes/bookRoutes");
const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/errorHandler");

const app = express();
const PORT = 3000;

// Middleware parsing JSON
app.use(express.json());

// Custom logger
app.use(logger);

// Static folder
app.use("/images", express.static(path.join(__dirname, "images")));

// Routes
app.use("/books", bookRoutes);

// Error handler (harus paling akhir)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server berjalan: http://localhost:${PORT}`);
});
