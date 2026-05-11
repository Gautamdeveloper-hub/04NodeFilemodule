
const fs = require("fs");
const path = require("path");

const fileName = "asyncpromise.txt";

const filePath = path.join(__dirname, fileName);

// const PathName = __dirname;

// fs.promises
//   .readdir(PathName)
//   .then((data) => console.log(data))
//   .catch((error) => console.log(error));

// const readFolder = async () =>{
//  try {

//   const data = await fs.promises.readdir(PathName)
//   console.log(data);

//  }
//   catch (error) {
//   console.log(error)

//  }

// }
// readFolder();

const writeFile = async () => {
  try {
    const file = await fs.writeFile(filePath, "gautam...", "utf-8");
    console.log(file);
  } 
  catch (error) {
    console.log(error);
  }
};
writeFile();
