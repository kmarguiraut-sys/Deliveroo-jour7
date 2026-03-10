import defaultImage from "../assets/images/default-image.webp";
import { IoIosStar } from "react-icons/io";

const Meal = ({ meal }) => {
  // cette fonction sert à raccourcir les strings si besoin :
  const formatingString = (str) => {
    if (str.length > 65) {
      return str.slice(0, 60) + "...";
    } else {
      return str;
    }
  };
  return (
    <article>
      <div>
        <h3>{meal.title}</h3>
        <p className="article-description">
          {formatingString(meal.description)}
        </p>
        <div className="price">
          <p>{meal.price} €</p>
          {meal.popular && (
            <p className="popular">
              <IoIosStar />
              {/* Logo d'étoile de la catégorie populaire */}
            </p>
          )}
        </div>
      </div>
      {meal.picture ? (
        <img src={meal.picture} alt="plat" />
      ) : (
        <img src={defaultImage} alt="default meal" />
      )}
    </article>
  );
};

export default Meal;
