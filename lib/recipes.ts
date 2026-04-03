import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const recipesDirectory = path.join(process.cwd(), 'lib/recipes');

export const getAllRecipes = () => {
    const fileNames = fs.readdirSync(recipesDirectory);
    const allRecipes = fileNames.map(fileName => {
        const slug = fileName.replace(/\.md$/, '');
        const fullPath = path.join(recipesDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const matterResult = matter(fileContents);
        return {
            slug,
            ...matterResult.data
        };
    });
    return allRecipes;
};

export const getRecipeBySlug = (slug) => {
    const fullPath = path.join(recipesDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    return {
        slug,
        ...matterResult.data
    };
};

export const getAllTags = () => {
    const allRecipes = getAllRecipes();
    const allTags = new Set();
    allRecipes.forEach(recipe => {
        if (recipe.tags) {
            recipe.tags.forEach(tag => allTags.add(tag));
        }
    });
    return Array.from(allTags);
};

export const getRecipesByTag = (tag) => {
    const allRecipes = getAllRecipes();
    return allRecipes.filter(recipe => recipe.tags && recipe.tags.includes(tag));
};

export const searchRecipes = (searchTerm) => {
    const allRecipes = getAllRecipes();
    return allRecipes.filter(recipe => {
        const titleMatch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
        const descriptionMatch = recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
        return titleMatch || descriptionMatch;
    });
};
