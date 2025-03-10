const fs = require("fs");

let matches = JSON.parse(fs.readFileSync("./src/data/matches.json", "utf-8"));
let deliveries = JSON.parse(fs.readFileSync("./src/data/deliveries.json", "utf-8"));
let outputPath = "./src/public/output/7-batsman_strike_rates.json"
function batsmanStrikeRate(matches, deliveries, player) {
    // Group matches by season using reduce
    let yearGroup = matches.reduce((group, match) => {
        (group[match.season] ||= []).push(match.id);
        return group;
    }, {});

    // Compute runs and balls for each season
    let new_obj = Object.entries(yearGroup).reduce((acc, [year, matchIds]) => {
        let filteredDeliveries = deliveries.filter(delivery =>
            matchIds.includes(delivery.match_id) && delivery.batsman === player
        );

        let stats = filteredDeliveries.reduce((obj, delivery) => {
            obj.runs += Number(delivery.batsman_runs);
            obj.balls += 1; // Every delivery is a ball faced
            return obj;
        }, { runs: 0, balls: 0 });

        if (stats.balls > 0) {
            acc[year] = Number(((stats.runs / stats.balls) * 100).toFixed(2));
        } else {
            acc[year] = 0;
        }

        return acc;
    }, {});

    // Convert result to JSON and save to file
    fs.writeFileSync(outputPath, JSON.stringify({ [player]: new_obj }, null, 2));
}

// Call the function for Virat Kohli
batsmanStrikeRate(matches, deliveries, "V Kohli");
