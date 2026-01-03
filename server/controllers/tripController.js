const db = require('../db');
const axios = require('axios');

exports.createTripPlan = async (req, res) => {
    try {
        const { userId, destination, startDate, endDate, budget } = req.body;
        // Save to DB
        const [result] = await db.execute(
            'INSERT INTO trip_plans (user_id, destination, start_date, end_date, budget) VALUES (?, ?, ?, ?, ?)',
            [userId || 1, destination, startDate, endDate, budget]
        );
        res.status(201).json({ message: 'Trip plan created', tripId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create trip plan' });
    }
};

exports.calculateBudget = (req, res) => {
    try {
        const { totalBudget, distance, travelStyle, includeAccommodation, includeActivities } = req.body;

        // Minimum budget validation
        if (totalBudget <= 100) {
            return res.json({
                allocation: null,
                warning: "Budget is very low. Please enter a budget greater than ₹100 to see the breakdown."
            });
        }

        // New Rule: If distance <= 70km, assign TOTAL budget to Transport
        if (distance <= 70) {
            return res.json({
                allocation: {
                    transport: totalBudget,
                    accommodation: 0,
                    activities: 0,
                    food: 0
                }
            });
        }

        // Special rule for low budgets (101-299): transport minimum 100
        if (totalBudget < 300) {
            const transportFixed = 100;
            const remainingBudget = Math.max(0, totalBudget - transportFixed);

            // Distribute remaining budget among other categories
            let accommodationRatio = 0.5;  // 50% of remaining
            let activitiesRatio = 0.3;     // 30% of remaining
            let foodRatio = 0.2;           // 20% of remaining

            // Handle Exclusions
            if (includeAccommodation === false || includeAccommodation === 'false') accommodationRatio = 0;
            if (includeActivities === false || includeActivities === 'false') activitiesRatio = 0;

            // Normalize ratios if any category is excluded
            const totalRatio = accommodationRatio + activitiesRatio + foodRatio;
            if (totalRatio > 0) {
                accommodationRatio = accommodationRatio / totalRatio;
                activitiesRatio = activitiesRatio / totalRatio;
                foodRatio = foodRatio / totalRatio;
            }

            const allocation = {
                transport: transportFixed,
                accommodation: remainingBudget * accommodationRatio,
                activities: remainingBudget * activitiesRatio,
                food: remainingBudget * foodRatio
            };

            // New Rule: If distance <= 70, move Food budget to Transport
            if (distance <= 70) {
                allocation.transport += allocation.food;
                allocation.food = 0;
            }

            return res.json({ allocation });
        }

        // Special rule for medium budgets (300-499): transport fixed at 300
        if (totalBudget < 500) {
            const transportFixed = 300;
            const remainingBudget = Math.max(0, totalBudget - transportFixed);

            // Distribute remaining budget among other categories
            let accommodationRatio = 0.5;  // 50% of remaining
            let activitiesRatio = 0.3;     // 30% of remaining
            let foodRatio = 0.2;           // 20% of remaining

            // Handle Exclusions
            if (includeAccommodation === false || includeAccommodation === 'false') accommodationRatio = 0;
            if (includeActivities === false || includeActivities === 'false') activitiesRatio = 0;

            // Normalize ratios if any category is excluded
            const totalRatio = accommodationRatio + activitiesRatio + foodRatio;
            if (totalRatio > 0) {
                accommodationRatio = accommodationRatio / totalRatio;
                activitiesRatio = activitiesRatio / totalRatio;
                foodRatio = foodRatio / totalRatio;
            }

            const allocation = {
                transport: transportFixed,
                accommodation: remainingBudget * accommodationRatio,
                activities: remainingBudget * activitiesRatio,
                food: remainingBudget * foodRatio
            };

            // New Rule: If distance <= 70, move Food budget to Transport
            if (distance <= 70) {
                allocation.transport += allocation.food;
                allocation.food = 0;
            }

            return res.json({ allocation });
        }

        // Normal budget allocation for budgets >= 500
        let transportRatio = 0.3;
        let accommodationRatio = 0.4;
        let activitiesRatio = 0.2;
        let foodRatio = 0.1;

        if (distance > 1000) { // Long distance
            transportRatio = 0.4;
            accommodationRatio = 0.3;
        }

        if (travelStyle === 'luxury') {
            accommodationRatio += 0.1;
            foodRatio += 0.1;
            activitiesRatio = Math.max(0, activitiesRatio - 0.1);
        }

        // Handle Exclusions
        if (includeAccommodation === false || includeAccommodation === 'false') accommodationRatio = 0;
        if (includeActivities === false || includeActivities === 'false') activitiesRatio = 0;

        // Normalize Ratios to ensure full budget usage
        const totalRatio = transportRatio + accommodationRatio + activitiesRatio + foodRatio;

        if (totalRatio > 0) {
            transportRatio = transportRatio / totalRatio;
            accommodationRatio = accommodationRatio / totalRatio;
            activitiesRatio = activitiesRatio / totalRatio;
            foodRatio = foodRatio / totalRatio;
        }

        const allocation = {
            transport: (totalBudget || 0) * transportRatio,
            accommodation: (totalBudget || 0) * accommodationRatio,
            activities: (totalBudget || 0) * activitiesRatio,
            food: (totalBudget || 0) * foodRatio
        };

        // New Rule: If distance <= 70, move Food budget to Transport
        if (distance <= 70) {
            allocation.transport += allocation.food;
            allocation.food = 0;
        }

        res.json({ allocation });
    } catch (error) {
        console.error("Error in calculateBudget:", error);
        // Fallback allocation
        res.json({
            allocation: {
                transport: 0,
                accommodation: 0,
                activities: 0,
                food: 0
            }
        });
    }
};

exports.chatWithBot = async (req, res) => {
    const { message } = req.body;
    const STACK_AI_URL = 'https://www.stack-ai.com/api/v1/YOUR_ENDPOINT_HERE'; // User must replace this
    const API_KEY = process.env.STACK_AI_API_KEY;

    try {
        if (API_KEY && API_KEY !== 'your_stack_ai_api_key' && STACK_AI_URL.includes('stack-ai.com')) {
            // Example Stack AI call structure
            const response = await axios.post(STACK_AI_URL,
                { "in-0": message },
                { headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' } }
            );
            res.json({ reply: response.data['out-0'] || "I didn't understand that." });
        } else {
            // Fallback Mock response for demonstration if no key is configured
            console.log('Using mock chatbot response. Configure STACK_AI_API_KEY and URL to use real bot.');
            setTimeout(() => {
                res.json({ reply: `[Mock AI]: You asked about "${message}". Based on your budget, I recommend visiting the City Museum and staying at the Backpacker Hostel.` });
            }, 500);
        }
    } catch (error) {
        console.error('Chatbot error:', error.message);
        res.status(500).json({ error: 'Chatbot service unavailable' });
    }
};

exports.getItinerary = async (req, res) => {
    // logic to fetch itinerary suggestions based on budget
    // Expecting query params: ?budget=1000
    const budget = parseFloat(req.query.budget) || 1000;
    const includeAccommodation = req.query.includeAccommodation !== 'false';
    const includeActivities = req.query.includeActivities !== 'false';

    // Simple heuristic: 40% for accommodation, 20% for activities per day/trip
    const maxAccommodationCost = budget * 0.4;
    const maxActivityCost = budget * 0.2;

    try {
        console.log(`[Itinerary] Fetching for budget: ${budget}`);

        let accommodations = [];
        let activities = [];

        try {
            // Fetch suitable accommodations
            if (includeAccommodation) {
                const [accResult] = await db.query(
                    'SELECT * FROM places WHERE type = "accommodation" AND cost_level <= ? LIMIT 5',
                    [maxAccommodationCost]
                );
                accommodations = accResult;
            }

            // Fetch suitable activities
            if (includeActivities) {
                const [actResult] = await db.query(
                    'SELECT * FROM places WHERE type = "activity" AND cost_level <= ? LIMIT 5',
                    [maxActivityCost]
                );
                activities = actResult;
            }
        } catch (dbError) {
            console.error('DB Error in getItinerary (using fallback):', dbError.message);
            // Fallback data if DB fails
            if (includeAccommodation) {
                accommodations = [
                    { name: 'Cozy Stay (Fallback)', type: 'accommodation', cost_level: maxAccommodationCost * 0.5, description: 'A nice fallback hotel' },
                    { name: 'City Hostel', type: 'accommodation', cost_level: maxAccommodationCost * 0.3, description: 'Budget friendly' }
                ];
            }
            if (includeActivities) {
                activities = [
                    { name: 'City Park', type: 'activity', cost_level: 0, description: 'Beautiful park' },
                    { name: 'Local Museum', type: 'activity', cost_level: 20, description: 'History and art' }
                ];
            }
        }

        // Ensure we handle cases where DB returns undefined or empty structure unexpectedly
        if (!accommodations) accommodations = [];
        if (!activities) activities = [];

        res.json({
            suggestions: [
                ...accommodations.map(a => ({ type: 'Accommodation', name: a.name, cost: a.cost_level, description: a.description })),
                ...activities.map(a => ({ type: 'Activity', name: a.name, cost: a.cost_level, description: a.description }))
            ]
        });
    } catch (err) {
        console.error('Critical Error fetching itinerary:', err);
        // Absolute last resort fallback
        res.json({
            suggestions: [
                { type: 'Accommodation', name: 'Emergency Fallback Hotel', cost: 100, description: 'System under maintenance' }
            ]
        });
    }
};
