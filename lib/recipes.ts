import fs from 'fs';
import path from 'path';

const RECIPEBOX_DIR = path.join(__dirname, '..', 'recipebox');

export function loadRecipes() {
    const recipeFiles = fs.readdirSync(RECIPEBOX_DIR);
    const recipes = recipeFiles.map(file => {
        const filePath = path.join(RECIPEBOX_DIR, file);
        const content = fs.readFileSync(filePath, 'utf-8');
        // Assuming the content is in Markdown format, parse accordingly
        return parseMarkdownRecipe(content);
    });
    return recipes;
}

function parseMarkdownRecipe(markdown) {
    // This function should parse the markdown content of a recipe
    // Implement parsing logic here
    return { title: '', ingredients: [], instructions: '' }; // Placeholder
}