const express = require('express')
const app = express();
const PORT = process.env.PORT || 4000;
app.get('/', (req, res) => {
    return res.json({message : 'Hey I am node js in container v2 '})
})
app.listen(PORT, () => {
    console.log(`server started on PORT:${PORT}`)
})