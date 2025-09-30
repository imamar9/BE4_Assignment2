const express = require('express');
const { initializeDB } = require("./db/db.connect")
const Recipe = require('./models/recipe.models');

initializeDB()

const app = express();
app.use(express.json());

app.post('/recipes', async (req, res) => {
  try {
    const newRecipe = new Recipe(req.body); 
    await newRecipe.save();
    res.status(201).json({ message: 'Recipe created successfully!', recipe: newRecipe });
  } catch (error) {
    res.status(400).json({ error: 'Error creating recipe' });
  }
});

app.get('/recipes', async (req, res) => {
  try {
    const recipes = await Recipe.find({});
    res.status(200).json({ recipes });
  } catch (error) {
    res.status(500).json({ error: "Error fetching recipes" });
  }
});

app.get('/recipes/title/:title', async (req, res) => {
  try {
    const recipeTitle = req.params.title;
    const recipe = await Recipe.findOne({ title: recipeTitle });
    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }
    res.status(200).json({ recipe });
  } catch (error) {
    res.status(500).json({ error: "Error fetching recipe" });
  }
});

app.get('/recipes/author/:author', async (req, res) => {
  try {
    const authorName = req.params.author;
    const recipes = await Recipe.find({ author: authorName });

    if (!recipes || recipes.length === 0) {
      return res.status(404).json({ error: "No recipes found for this author" });
    }

    res.status(200).json({ recipes });
  } catch (error) {
    res.status(500).json({ error: "Error fetching recipes" });
  }
});

app.get('/recipes/difficulty', async (req, res) => {
  try {
    const recipes = await Recipe.find({ difficulty: "Easy" });
    if (!recipes || recipes.length === 0) {
      return res.status(404).json({ error: "No Easy difficulty recipes found" });
    }
    res.status(200).json({ recipes });
  } catch (error) {
    res.status(500).json({ error: "Error fetching recipes by difficulty" });
  }
});

app.post('/recipes/:id', async (req, res) => {
  try {
    const recipeId = req.params.id;
    const newDifficulty = req.body.difficulty;

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      recipeId,
      { difficulty: newDifficulty },
      { new: true }
    );

    if (!updatedRecipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    res.status(200).json({ message: "Recipe difficulty updated", recipe: updatedRecipe });
  } catch (error) {
    res.status(500).json({ error: "Error updating recipe difficulty" });
  }
});

app.post('/recipes/title/:title', async (req, res) => {
  try {
    const recipeTitle = req.params.title;
    const { prepTime, cookTime } = req.body;

    const updatedRecipe = await Recipe.findOneAndUpdate(
      { title: recipeTitle },
      { prepTime, cookTime },
      { new: true }
    );

    if (!updatedRecipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    res.status(200).json({ message: "Recipe times updated", recipe: updatedRecipe });
  } catch (error) {
    res.status(500).json({ error:  "Error updating recipe times" });
  }
});

app.delete('/recipes/:id', async (req, res) => {
  try {
    const recipeId = req.params.id;
    const deletedRecipe = await Recipe.findByIdAndDelete(recipeId);

    if (!deletedRecipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    res.status(200).json({ message: "Recipe deleted successfully", recipe: deletedRecipe });
  } catch (error) {
    res.status(500).json({ error: "Error deleting recipe" });
  }
});

const PORT=3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})