const express = require('express');
const cors = require('cors'); 
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());    

app.get('/health', (req, res) => {
    res.json({status: "Node backend is running."});
});

const PORT= process.env.PORT || 3000;
const tagRoutes =require('./routes/tagRoutes'); 
app.use('/api', tagRoutes);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}
)