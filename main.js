const { error, log } = require("console");
const fs = require("fs");
const path = require("path");

// sync

// const fileName1 = "test.text";
const fileName = "testAsync1.text";
const filePath = path.join(__dirname, fileName);

const fileWrite = fs.writeFileSync(filePath, " hey gautam develoepr", "utf-8");
console.log(fileWrite);

const newFile = fs.writeFileSync(
  filePath,
  " Are you ready to learn Mern",
  "utf-8",
);
console.log(newFile);


const updateFile = fs.appendFileSync(filePath , "\ngautam also try to learn Native");
console.log(updateFile)

const readFile = fs.readFileSync(filePath ,  "utf-8")
// console.log(readFile);


const deleteFile = fs.unlinkSync(filePath);
console.log(deleteFile);




asnyc 

const fileWrite = fs.writeFile(filePath,"hey gautam DEveloper" ,"utf-8", (err) =>{
if(err) console.error(err);
else console.log(" File has been Saved")
})


const readFile =fs.readFile(filePath,"utf-8" , (err,data)=>{
  if(err) console.log(err)
    else console.log(data)
})

 const appnedFile = fs.appendFile(filePath, " \n now gautam develeper update there skills native", "utf-8", (err) =>{
  if(err) console.log(err)
    else console.log(" File updated successfully.")
 })

 const readData = fs.readFile(filePath , "utf-8" , (err,data)=>{
  if(err) console.log(err);
  else console.log(data)
   
 })


 const deleteFile = fs.unlink(filePath, (err) =>{
  if(err) console.log("error occured:" , err)
    else console.log(" file Delete successFully");
    
 })


const fileWrite = fs.writeFile(filePath, "gautam are you feeling good" ,"utf-8" ,(error) =>{
 if(error) console.log(error)
  else console.log(" file saved");
  

})



