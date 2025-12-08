const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

http.createServer((req, resp) => {

    // Serve form.html
    if (req.url === '/' && req.method === 'GET') {
        fs.readFile('form.html', 'utf-8', (error, data) => {
            if (error) {
                resp.writeHead(500, { "content-type": "text/plain" });
                resp.end("Internal Server Error");
                return;
            }
            resp.writeHead(200, { "content-type": "text/html" });
            resp.end(data);
        });

    }
    // Handle Post Submit
    else if (req.url === '/submit' && req.method === 'POST') {

        let databody = [];
        req.on('data', chunk => databody.push(chunk));

        req.on('end', () => {
            let rawData = Buffer.concat(databody).toString();
            let formData = querystring.parse(rawData);

            // Load result.html
            fs.readFile('result.html', 'utf-8', (err, fileData) => {
                if (err) {
                    resp.writeHead(500, { "content-type": "text/plain" });
                    resp.end("Server Error");
                    return;
                }

                // Replace placeholders
                let htmlOutput = fileData
                    .replace('{{name}}', formData.username)
                    .replace('{{father}}', formData.father)
                    .replace('{{phone}}', formData.phone)
                    .replace('{{email}}', formData.email);

                resp.writeHead(200, { "content-type": "text/html" });
                resp.end(htmlOutput);
            });
        });

    }
    // 404
    else {
        resp.writeHead(404, { "content-type": "text/plain" });
        resp.end("404 Not Found");
    }

}).listen(2200, () => {
    console.log("Server running at http://localhost:2200");
});
