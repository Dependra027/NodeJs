// stream.pipe(), the methods used to take a readable stream and connect it to a writeable steam.

// Stream.pipe(destination,option);

//instead of writting the code of 16 , we can write only one line code
const fs = require("fs");
const http = require("http");

const server = http.createServer();

server.on("request", (req, res) => {
    const rstream = fs.createReadStream("input.txt");

    // Handle errors during stream reading
    rstream.on("error", (err) => {
        res.statusCode = 500;
        res.end("Error reading file: " + err.message);
    });

    // Set appropriate Content-Type header
    res.setHeader("Content-Type", "text/plain");

    // Pipe the file stream to the response
    rstream.pipe(res);
});

server.listen(8000, "127.0.0.1", () => {
    console.log("Server is running at http://127.0.0.1:8000/");
});
