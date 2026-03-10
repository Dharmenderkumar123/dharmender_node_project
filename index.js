require('dotenv').config();
const express = require("express");
const cors = require("cors");
const app = express();
const authRoutes = require("./routes/auth");
const pushRoutes = require("./routes/push");
const searchRoutes = require("./routes/search");
const db = require('./models'); 
const { startPushWorker } = require("./src/firebase/pushWorker");

app.use(cors());      
app.use(express.json());     

db.sequelize.sync({ force: false })
  .then(() => console.log("Database connected and synced..."))
  .catch(err => console.log("Error syncing database: " + err.message));

app.use("/api/auth", authRoutes);
app.use("/api/push", pushRoutes);
app.use("/api/search", searchRoutes);


app.use(require('./config/i18n')); 

app.get("/", (req, res) => {
  res.send("Server Running ✅");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  startPushWorker();
  console.log(`Server running on http://localhost:${PORT}`);
});
