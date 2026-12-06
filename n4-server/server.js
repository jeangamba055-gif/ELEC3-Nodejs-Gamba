
 // Student: Jean Gamba
 // Section: IV-BSIT C
 // Activity: N4 - Basic HTTP Server
 // Date: November 30, 2026

const http = require("http");

// Create HTTP server
const server = http.createServer((req, res) => {

    // Home page
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>BSIT Student Portal</h1>
            <h2>Welcome!</h2>
            <p>Student Name: Jean Gamba</p>
            <p>Section: IV-BSIT C</p>
            <p>This is my Node.js HTTP Server.</p>
        `);
    }

    // About page
    else if (req.url === "/about" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>About the Student</h1>
            <p>My name is Jean Gamba.</p>
            <p>I am a Bachelor of Science in Information Technology student.</p>
            <p>I am currently learning Node.js and web development.</p>
        `);
    }

    // Contact page
    else if (req.url === "/contact" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Student Contact Page</
            <p>Section: IV-BSIT C</p>
            <p>This page is part of my Node.js activity.</p>
        `);
    }

    // 404 Page
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The requested page does not exist.</p>
        `);
    }
});

// Start server on port 8000
server.listen(8000, () => {
    console.log("==================================");
    console.log("BSIT STUDENT PORTAL SERVER");
    console.log("==================================");
    console.log("Server running: http://localhost:8000");
    console.log("Student: Jean Gamba");
    console.log("Section: IV-BSIT C");
});

