// Jared Alejandro Marquez Muñoz Grado - A01563604
const express = require("express")
const app = express()

app.use(express.json())
app.get("/get", (req, res) => {
    res.json({
        "message": "Hello, world!"
    })
})
app.post("/", (req, res) => {
    res.json({
        "message": "Created item"
    })
})
app.put("/:id", (req, res) => {
    res.json({
        "message": "Updated item with id: " + req.params.id
    })
})
app.delete("/:id", (req, res) => {
    res.json({
        "message": "Deleted item with id: " + req.params.id
    })
})
app.listen(8080, () => {
    console.log(`Listening on port 8080`)
})