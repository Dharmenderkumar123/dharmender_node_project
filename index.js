require('dotenv').config();
const express = require("express");
const cors = require("cors");
const app = express();
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const reqRoutes = require("./routes/request");
const durationRoutes = require("./routes/duration");
const orderRoutes = require("./routes/order");

// 1. Change this to point to your MODELS folder
// This triggers the associations and model definitions
const db = require('./models'); 

app.use(cors());      
app.use(express.json());     

// 2. Database Sync (Optional but recommended for testing)
// This ensures your tables exist and match your models
db.sequelize.sync({ force: false })
  .then(() => console.log("Database connected and synced..."))
  .catch(err => console.log("Error syncing database: " + err.message));

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/request", reqRoutes);
app.use("/api/duration", durationRoutes);
app.use("/api/order", orderRoutes);

app.use(require('./config/i18n')); 

app.get("/", (req, res) => {
  res.send("Server Running ✅");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));