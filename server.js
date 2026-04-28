const express = require("express");
const fileSystem = require("fs");

const app = express();
app.use(express.urlencoded({
    extended: true
}));

function nameValidation(name){
    // if (name ===""){
    //     return false;
    // }

    if (!name) 
        return false;

    let numbersOnly = true;

    for (let x = 0; x < name.length; x++){

        if(name[x] < "0" || name[x] >"9") {
            numbersOnly = false;
            break;
        }
    }

    return !numbersOnly;
}

function pwValidation(pw) {

    if(pw.length < 10){
        return false;
    }

    let containNum = false;
    let containChar = false;

    for(let x = 0; x < pw.length; x++) {
        let char = pw[x];

        // if (char >= "A" && char <="Z") {
        //     containChar = true;
        // }
        // else if (char >= "a" && char <="z") {
        //     containChar = true;
        // }

        if((char >= "A" && char <="Z") || (char >= "a" && char <= "z")) {
            containChar = true;
        }

        if(char >= "0" && char <= "9"){
            containNum = true;
        }
        
    }

    return containChar && containNum;
}

function idValidation (id) {
    // return ^\d{3}-\d{3}-\d{3}-\d{3}$

    if(id.includes("."))
        return false;

    let onlyNum = "";

    for(let x = 0; x < id.length; x++) {
        
        let char = id[x];

        if(char>= "0" && char <= "9"){
            onlyNum += id[x];
        }
        else {
            return false
        }
    }
    return onlyNum.length === 12;
}

app.post("/protectaccess", (req,res) >= {
    let : name = req.body.name,
    let : pw = req.body.pw,
    let : IDNumber = req.body.IDnumber,

    let : valid = nameValidation(name) && pwValidation(pw) && idValidation(IDnumber),

    let : pwMasking = "*".repeat(password.length),

    let : results = `${name}, ${pwMasking}, ${IDNumber}`,

    fileSystem : writeFilesSync("accessresults.txt"),

    res : send(`
        <html>
        <body>
            <h1 style="color:${isValid ? 'green' : 'red'};">
                ${isValid ? 'Successful' : 'Access Denied! Invalid Data'}
            </h1>
            <p>${result}</p>
            <a href="/">Go Back</a>
        </body>
        </html>
    `),
});

app.listen(3000, () => console.log("Server running on port 3000"));