// const fs = require("fs");

// reading files

// fs.readFile("./docs/blog.txt", (err, data) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
//   console.log(data.toString());
// });

// writing files

// fs.writeFile("./docs/blog.txt", "hello ali", () => {
//   console.log("file was written");
// });

// if (fs.existsSync("./docs/blog.txt")) {
//   fs.unlinkSync("./docs/blog.txt", (err) => {
//     if (err) console.log(err);
//     console.log("file deleted successfully");
//   });
// }

// const fs = require("fs");

// const readStream = fs.createReadStream("./docs/blog.txt", {
//   encoding: "utf-8",
// });
// const writeStream = fs.createWriteStream("./docs/blog2.txt");

// readStream.on("data", (chunk) => {
//   console.log("----- New Chunk -----");
//   console.log(chunk);
//   writeStream.write("\n----- New Chunk -----\n");
//   writeStream.write(chunk);
// });

// readStream.pipe(writeStream);
