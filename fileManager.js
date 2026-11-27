


const fs = require('fs');
const path = require('path');

const command = process.argv[2];
const filename = process.argv[3];
const content = process.argv[4];

const filePath = path.join(__dirname, filename);

switch (command) {
    case 'create':
        fs.writeFileSync(filePath, content);
        console.log('File created successfully!');
        break;

    case 'read':
        if (fs.existsSync(filePath)) {
            console.log(fs.readFileSync(filePath, 'utf8'));
        } else {
            console.log('File not found!');
        }
        break;

    case 'update':
        fs.appendFileSync(filePath, content);
        console.log('File updated successfully!');
        break;

    case 'list':
        console.log(fs.readdirSync(__dirname));
        break;

    case 'delete':
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log('File deleted successfully!');
        } else {
            console.log('File not found!');
        }
        break;

    default:
        console.log('Invalid command!');
}