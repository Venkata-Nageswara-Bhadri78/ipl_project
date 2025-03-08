const { json } = require("stream/consumers");

// Function to convert CSV to JSON using loops
const fs = require("fs");

function csvToJSONConvertion(csvFilePath, jsonFilePath){
    try{
        let data = fs.readFileSync(csvFilePath, "utf8");
        
        let array = [];
        let temp = "";
        for(let i=0 ; i<data.length ; i++){
            if(data[i]==='\n' || i===data.length-1){
                array.push(temp);
                temp = "";
            }
            else{
                temp += data[i];
            }
        }
        //Extract Headers
        temp = "";
        let headers = [];
        for(let i=0 ; i<array[0].length ; i++){
            if(array[0][i]===','){
                headers.push(temp);
                temp = "";
                continue;
            }
            temp += array[0][i];
        }
        headers.push(temp);

        let jsonData = [];
        //console.log(headers);
        for(let i=1 ; i<array.length ; i++){
            let loop = {};
            let tempArray = array[i].split(",");
            for(let j=0 ; j<headers.length ; j++){
                loop[headers[j]] = tempArray[j] || "";
            }
            jsonData.push(loop);
        }
        fs.writeFileSync(jsonFilePath, JSON.stringify(jsonData, null, 2), "utf8");
        
        console.log("Sucessfully Converted CSV file to JSON data");
    }
    catch(error){
        console.log("Error in Converting CSV - JSON : "+error.message);
    }
    
    //console.log(jsonData);
}
csvToJSONConvertion("./src/data/deliveries.csv", "./src/data/deliveries.json");
csvToJSONConvertion("./src/data/matches.csv", "./src/data/matches.json");
