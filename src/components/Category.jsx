import Meal from "./Meal";

const Category = ({ category }) => {
  return (
    <div className="category">
      <h2 className="bold">{category.name}</h2>
      <div>
        {category.meals.map((meal) => {
          // console.log(meal);
          //{
          //     "id": "1519055545-126",
          //     "url": "https://deliveroo.fr/fr/menu/paris/3eme-temple/le-pain-quotidien-bretagne",
          //     "title": "Pot-au-feu de légumes bio, curry bio et poulet grillé",
          //     "description": "",
          //     "price": "6.90",
          //     "picture": "https://f.roocdn.com/images/menu_items/1493250/item-image.jpg"
          // }
          return <Meal meal={meal} key={meal.id} />;
        })}
      </div>
    </div>
  );
};

export default Category;
