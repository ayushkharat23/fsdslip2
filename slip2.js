const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {

    const q = url.parse(req.url, true);

    // Show HTML form
    if (q.pathname == "/") {
        res.write(`
            <h2>Login Form</h2>
            <form action="/login">
                Username: <input name="username"><br><br>
                Password: <input name="password"><br><br>
                <button type="submit">Login</button>
            </form>
        `);
        res.end();
    }

    // Handle login
    else if (q.pathname == "/login") {

        let username = q.query.username;
        let password = q.query.password;

        let correctUser = "admin";
        let correctPass = "123";

        if (username == correctUser && password == correctPass) {
            res.write("Login successfully completed");
        } else {
            res.write("Login fail");
        }

        res.end();
    }

});

server.listen(3000, () => {
    console.log("Server running");
});