const express = require('express')
const app = express()
const port = 3000

// cartella pubblica
app.use(express.static('public'));

// rotta di home
app.get('/', (req, res) => {
    res.send("Benvenuto");
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});


