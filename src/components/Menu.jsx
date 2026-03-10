import Basket from "./Basket";
import Category from "./Category";

const Menu = ({ data }) => {
  // data => data.categories originel !

  return (
    <section className="menu">
      <div className="container">
        <div className="left-menu">
          {data.map((category, index) => {
            // console.log(category);
            // {
            // "name": "Brunchs",
            // "meals": []
            // }
            // on va conditionner le return du .map au fait que category.meal ne soit pas un tableau vide
            return (
              category.meals.length > 0 && (
                <Category category={category} key={category.name + index} />
              )
            );
          })}
        </div>
        <Basket />
      </div>
    </section>
  );
};

export default Menu;
