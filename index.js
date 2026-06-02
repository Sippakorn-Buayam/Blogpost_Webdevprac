import express from "express";

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true })); 
app.use(express.static("public"))

const blog_data = {};

app.get("/", (req,res) => {
    res.render("index.ejs", {blog_data: blog_data})
})

app.get("/create",(req,res) => {
    res.render("create.ejs")
})

app.listen(port,() => {
    console.log(`Server is running on port ${port}.`)
})

app.post("/create", (req, res) => {
    blog_data[req.body.title] = req.body.content
    res.redirect("/create")
})

app.get("/blog/:title",(req, res) => {
    const title = req.params.title;
    res.render("content.ejs", {head: title, main_text: blog_data[title]})
})
