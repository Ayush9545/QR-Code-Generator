import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
    .prompt([
        {
            message: "Type in your URL",
            name: "URL",
        },
    ])
    .then((answer) =>{
        const url = answer.URL;
        var qr_svg = qr.image(url);
        qr_svg.pipe(fs.createWriteStream('qr_image.png'));
        fs.writeFile('URL.txt', url, err => {
            if (err) {
              console.error(err);
            } else {
              // file written successfully
            }
        });
    })
    .catch((error)=>{
        if (error.isTtyError){

        } else{

        }
    });