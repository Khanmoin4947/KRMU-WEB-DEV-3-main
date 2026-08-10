const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.method === "GET") {

    
        if (req.url === "/") {
            res.statusCode = 200;
            res.end(JSON.stringify({
                message: "Welcome to Home"
            }));
        }

    
        else if (req.url === "/api/data") {
            res.statusCode = 200;
            res.end(JSON.stringify({
                data: [1, 2, 3, 4, 5]
            }));
        }

    
        else if (req.url === "/about") {
            res.statusCode = 200;
            res.end(JSON.stringify({
                message: "About Page"
            }));
        }

    
        else {
            res.statusCode = 404;
            res.end(JSON.stringify({
                error: "Not Found"
            }));
        }

    } else {

        res.statusCode = 405;
        res.end(JSON.stringify({
            error: "Method Not Allowed"
        }));
    }
});


server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});