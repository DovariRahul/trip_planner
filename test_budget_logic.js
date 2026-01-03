
function calculateAllocation(budget, includeAccommodation, includeActivities) {
    let transportRatio = 0.3;
    let accommodationRatio = 0.4;
    let activitiesRatio = 0.2;
    let foodRatio = 0.1;

    // Simulate luxury adjustment or distance since user didn't specify, use defaults
    // Basic defaults used above.

    // Handle Exclusions
    if (!includeAccommodation) accommodationRatio = 0;
    if (!includeActivities) activitiesRatio = 0;

    // Normalize
    const totalRatio = transportRatio + accommodationRatio + activitiesRatio + foodRatio;

    if (totalRatio > 0) {
        transportRatio = transportRatio / totalRatio;
        accommodationRatio = accommodationRatio / totalRatio;
        activitiesRatio = activitiesRatio / totalRatio;
        foodRatio = foodRatio / totalRatio;
    }

    return {
        transport: budget * transportRatio,
        accommodation: budget * accommodationRatio,
        activities: budget * activitiesRatio,
        food: budget * foodRatio
    };
}

console.log("Testing budget 500, unselecting Accommodation and Activities:");
const result = calculateAllocation(500, false, false);
console.log(result);

// Expected:
// Trans (0.3) + Food (0.1) = 0.4
// Trans = (0.3/0.4)*500 = 0.75 * 500 = 375
// Food = (0.1/0.4)*500 = 0.25 * 500 = 125
