const path = require("path");
const fs = require("fs");
const { error, log } = require("console");

const fileDir = __dirname;

// fs.promises.readdir(fileDir)
// .then((data)=> console.log(data))
// .catch((err)=> console.log(err))

//  fs.promises.readdir(fileDir)
//   .then((data) => console.log(data))
//   .then((error) => console.log(error));

// // api
// const api = fetch("https://dummyjson.com/users")
//   .then((res) => res.json())
//   .then((data) => console.log(data))
//   .catch((error) => console.log(error));

const fileName = "fspromise1.txt";
const filePath = path.join(__dirname, fileName);

// write
// const promise = fs.promises.writeFile(filePath,"gautam use promise to go ..." ,"utf-8")
// .then( data => console.log( data))
// .catch( error => console.log(error))

// read
// fs.promises
//   .readFile(filePath, "utf-8")
//   .then((data) => console.log(data))
//   .catch((error) => console.log(error));

// Append

// fs.promises.appendFile(filePath , " \n gautam  update there...." , "utf-8")
// .then((data)=> console.log(data))
// .catch((err)=> console.log(err))

/// Delete
// fs.promises
//   .unlink(filePath)
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));

// fs.promises.writeFile(filePath, "now we create a mern " , "utf-8")
// .then(data => console.log(data)
// .catch(err => console.log(err)
// ))
fs.promises
  .readFile(filePath, "utf-8")
  .then((data) => console.log(data))
  .catch((err) => console.log(err))

  fs.promises
    .appendFile(filePath, " \ngautam ...." , "utf-8")
    .then((data) => console.log(data))
    .catch((err) => console.log(err));

