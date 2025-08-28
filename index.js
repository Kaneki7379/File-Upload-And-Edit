const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, res) {
  fs.readdir(path.join(__dirname, "files"), function (err, files) {
    if (err) {
      console.error(err);
      files = []; // ✅ fallback so EJS won’t break
    }
    res.render("index", { files: files });
  });
});

app.get("/file/:filename", function (req, res) {
  fs.readFile(
    `./files/${req.params.filename}`,
    "utf-8",
    function (err, filedata) {
      res.render("show", {
        filename: req.params.filename,
        filedata: filedata,
      });
    }
  );
});

app.post('/edit',function(req,res){
    fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new}`,function(err){
        res.redirect("/");
    })
});

app.get('/edit/:filename',function(req,res){
    res.render('edit',{filename:req.params.filename});
})

app.post("/create", function (req, res) {
  fs.writeFile(
    path.join(__dirname, "files", `${req.body.title.split(" ").join("")}.txt`),
    req.body.details,
    function (err) {
      if (err) console.error(err); // ✅ log errors if any
      res.redirect("/");
    }
  );
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
