/*
var rectangle = require('./rect');
console.log(rectangle.area(5, 4));
console.log(rectangle.perimeter(5, 4));

var math = require('./math');
console.log(math.sum(2, 5, 7, 8, 9));
console.log(math.multiply(2, 5, 7, 8, 9));

var os = require('os');
console.log("Type of os is " + os.type());
console.log("Total memory: " + os.totalmem()/1024**3);
console.log("Free memory: " + os.freemem()/1024**3);
console.log("Host name: " + os.hostname());

var path = require('path');
var prop = path.parse(__dirname);
var fileprop = path.parse(__filename);
console.log(prop);
console.log("File Props");
console.log(fileprop);

var fs = require('fs');
console.log(fs.readdirSync('./'))

var fs = require('fs');
try {
    const data = fs.readFileSync('sample.txt', 'utf-8')
    console.log(data)
}
catch(e) {
    console.error(e)
}

var fs = require('fs');
try {
    const result = "Hello, Welcome to Tech Jobs."
    fs.writeFileSync('sample.txt', result);
    console.log("Written")
}
catch(e) {
    console.error(e)
}

var readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("what is your name? ", (username)=>{
    console.log("Hello " + username);
    rl.close()
})

var fs = require('fs');
var readline = require('readline');
try {
    const result = "Hello World!"
    fs.writeFileSync('sample.txt', result);
    console.log("Written")
}
catch(e) {
    console.error(e)
}
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("What is your name? ", (username)=>{
    fs.appendFileSync('sample.txt', username);
    console.log("Contactination")
    rl.close()
})

var http = require('http');
const server = http.createServer((req, res)=>{
    res.writeHead(200, 'content-type', 'text/html');
    res.end("<h1>Hello World</h1>");
});
var port = 4300;
server.listen(port, ()=>{
    console.log(`Server running at : http://localhost:${port}`);
})
*/
var http = require('http');
const server = http.createServer((req, res)=>{
    res.writeHead(200, {'Content-Type' : 'text/html'});
    if(req.method == "GET" && req.url == "/hello") {
        res.end("Hello World!")
    }
    else if(req.method == "GET" && req.url == "/products") {
        res.end("You will recieve porducts soon")
    }
});
var port = 4300;
server.listen(port, ()=>{
    console.log(`Server running at : http://localhost:${port}`);
})