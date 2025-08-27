// Import required built-in modules using ES Module syntax
import http from 'http'; // For creating the web server
import fs from 'fs'; // To read HTML and CSS files
import path from 'path'; // To work with file paths
import routes from './routes.js'; // Custom routing logic

const PORT = 3000; // Server will listen on this port

// Create the HTTP server
const server = http.createServer((req, res) => {
    // Get the file path from the routing function
    const filePath = routes(req.url);

    // If route not found, serve custom 404 page
    if (!filePath) {
        fs.readFile(path.join('pages', '404.html'), (err, content) => {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(content); // Show the 404 error page
        });
        return;
    }

    // Read the file asynchronously
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(500); // Internal server error
            res.end('Server Error');
        } else {
            // Determine the content type
            const ext = path.extname(filePath);
            let contentType = 'text/html';
            if (ext === '.css') contentType = 'text/css';

            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content); // Return the HTML or CSS content
        }
    });
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
