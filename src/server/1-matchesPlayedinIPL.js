const fs = require("fs");
// Number of matches played per year for all the years in IPL.

const extMatchesData = JSON.parse(fs.readFileSync('./src/data/matches.json', 'utf8'));
// const extDelData = fs.readFileSync('../data/deliveries.json', 'utf8');

function functionHere(data){
    let answer = {};
    for(let i=0 ; i<data.length ; i++){
        if(!answer[data[i].season]){
            answer[data[i].season] = 0;
        }
        answer[data[i].season] += 1;
    }
    fs.writeFileSync("./src/public/output/1-matchesPlayedinIPL.json", JSON.stringify(answer, null, 2), 'utf8');
    // console.log(answer);
    //fs.writeFileSync('./src/data/public/output/matchesPerYear.json', JSON.stringify(answer, null, 2), "utf8");

    console.log("Sucessfully Extraced Number of MAtches for Year");
}
functionHere(extMatchesData);