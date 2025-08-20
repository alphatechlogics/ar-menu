import { readFileSync } from "fs";

export async function load({ params }) {
    // Load dish data from JSON file
    const dishDataJson = readFileSync("static/data/dishes.json", "utf-8");
    const dishData = JSON.parse(dishDataJson);
    
    // Get dish data for the specific slug
    const dish = dishData[params.slug];
    
    return {
        sceneFile: dish?.model || `assets/${params.slug}.glb`,
        dish: dish || {
            name: params.slug,
            price: "$0.00",
            description: "No description available",
            ingredients: [],
            image: "",
            model: `assets/${params.slug}.glb`
        },
        slug: params.slug
    };
}