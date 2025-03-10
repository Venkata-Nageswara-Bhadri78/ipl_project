const fs = require("fs");
// Number of matches played per year for all the years in IPL.

const extMatchesData = JSON.parse(fs.readFileSync('./src/data/matches.json', 'utf8'));
// const extDelData = fs.readFileSync('../data/deliveries.json', 'utf8');

function functionHere(data){
    //return data.map(a => (a.season : ));
    const matchesPerYear = data.reduce((acc, match) => {
        acc[match.season] = (acc[match.season] || 0) + 1;
        return acc;
    }, {});
    
    fs.writeFileSync("./src/public/output/1-matchesPlayedinIPL.json", JSON.stringify(matchesPerYear, null, 2), "utf8");
    console.log("Successfully Extracted Number of Matches for Each Year");
    /*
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
    */
    //console.log("Sucessfully Extraced Number of MAtches for Year");
}
functionHere(extMatchesData);