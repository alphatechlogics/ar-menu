import { base } from "$app/paths";
import { readFileSync } from "fs";

export async function load(args) {
    // Load dish data from JSON file
    const dishDataJson = readFileSync("static/data/dishes.json", "utf-8");
    const dishData = JSON.parse(dishDataJson);
    
    // Convert dish data to array format for menu
    const entries = Object.values(dishData).map((dish: any) => ({
        name: dish.name,
        price: dish.price,
        description: dish.description,
        ingredients: dish.ingredients,
        image: dish.image,
        model: dish.model,
        url: base + "/menu/" + dish.slug,
        slug: dish.slug
    }));

    console.log(entries);

    return {
        entries: entries
    };
}