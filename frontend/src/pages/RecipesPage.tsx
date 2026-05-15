import DashboardLayout from '../layouts/DashboardLayout'

import RecipeCard from '../components/recipes/RecipeCard'

const recipes = [
  {
    id: 1,
    title: 'Chicken Salad',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
    time: '20 min',
  },
  {
    id: 2,
    title: 'Tomato Pasta',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9',
    time: '30 min',
  },
  {
    id: 3,
    title: 'Healthy Breakfast',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061',
    time: '15 min',
  },
]

const RecipesPage = () => {
  return (
    <DashboardLayout>

      <div>

        <h1 className="
          text-3xl font-bold
          mb-8
        ">
          Recipes
        </h1>

        <div className="
          grid
          lg:grid-cols-3
          md:grid-cols-2
          grid-cols-1
          gap-5
        ">

          {recipes.map((recipe) => (

            <RecipeCard
              key={recipe.id}
              title={recipe.title}
              image={recipe.image}
              time={recipe.time}
            />

          ))}

        </div>

      </div>

    </DashboardLayout>
  )
}

export default RecipesPage