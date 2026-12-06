
// Student: Jean Gamba
// Section: IV-BSIT C
// Activity: N6 - Middleware and API Testing
// Date: November 30, 2026
// Context: BSIT Student Records

const http = require("http");

// Sample BSIT student records
let students = [
    { id: 1, name: "Jean Gamba", section: "IV-BSIT C", course: "BSIT" },
    { id: 2, name: "Eah Santos", section: "IV-BSIT C", course: "BSIT" },
    { id: 3, name: "Pual Reyes", section: "IV-BSIT C", course: "BSIT" }
];

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    const urlParts = req.url.split("/");
    const id = Number(urlParts[3]);

    // GET - Display all students
    if (req.method === "GET" && req.url === "/api/students") {
        res.writeHead(200);
        res.end(JSON.stringify(students));
    }

    // GET - Display student by ID
    else if (
        req.method === "GET" &&
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3]
    ) {
        const student = students.find(item => item.id === id);

        if (student) {
            res.writeHead(200);
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Student not found" }));
        }
    }

    // POST - Add new student
    else if (req.method === "POST" && req.url === "/api/students") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const newStudent = JSON.parse(body);

                if (!newStudent.name || !newStudent.section || !newStudent.course) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: "Name, section, and course are required"
                    }));
                    return;
                }

                newStudent.id = students.length
                    ? Math.max(...students.map(s => s.id)) + 1
                    : 1;

                students.push(newStudent);

                res.writeHead(201);
                res.end(JSON.stringify(newStudent));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }
        });
    }

    // PUT - Update student
    else if (
        req.method === "PUT" &&
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3]
    ) {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            const student = students.find(item => item.id === id);

            if (!student) {
                res.writeHead(404);
                res.end(JSON.stringify({ message: "Student not found" }));
                return;
            }

            try {
                const updatedData = JSON.parse(body);

                student.name = updatedData.name ?? student.name;
                student.section = updatedData.section ?? student.section;
                student.course = updatedData.course ?? student.course;

                res.writeHead(200);
                res.end(JSON.stringify(student));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }
        });
    }

    // DELETE - Remove student
    else if (
        req.method === "DELETE" &&
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3]
    ) {
        const index = students.findIndex(item => item.id === id);

        if (index !== -1) {
            const deletedStudent = students.splice(index, 1)[0];

            res.writeHead(200);
            res.end(JSON.stringify({
                message: "Student deleted",
                student: deletedStudent
            }));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Student not found" }));
        }
    }

    // Unknown route
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

// Start server
server.listen(8002, () => {
    console.log("================================");
    console.log("       N6 STUDENT API");
    console.log("================================");
    console.log("Student: Jean Gamba");
    console.log("Section: IV-BSIT C");
    console.log("Server running at http://localhost:8002");
});
 

