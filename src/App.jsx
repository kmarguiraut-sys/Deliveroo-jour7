// import { useState, useEffect } from "react";
// import axios from "axios";
// import deliverooLogo from "./assets/deliveroo_logo.png";

// import "./App.css";

// function App() {
//   const [data, setData] = useState(null);
//   const [isLoading, setisLoading] = useState(true);
//   const [basket, setBasket] = useState([]);
//   // useState value is an empty array

//   const addToBasket = (meal) => {
//     setBasket([...basket, meal]);
//   };
//   // I initialise my funciton.

//   useEffect(() => {
//     // on appelle le composant fetchData une seule fois à la naissance du composant
//     const fetchData = async () => {
//       try {
//         const response = await axios.get("http://localhost:3000/");
//         // .data car on utilise axios :
//         // on va envoyer response.data dans un state, ceci afin qu'une fois les informations reçues de l'API, notre page ré-actualise l'affichage
//         setData(response.data);
//         setisLoading(false);
//       } catch (error) {
//         error.message && console.log(error.message);
//         error.response && console.log(error.response.data);
//       }
//     };
//     fetchData();
//   }, []);

//   return isLoading ? (
//     // <ClipLoader
//     //   color={"red"}
//     //   loading={isLoading}
//     //   size={150}
//     //   aria-label="Loading Spinner"
//     //   data-testid="loader"
//     // />
//     <p>Chargement...</p>
//   ) : (
//     <main className="page">
//       <header className="site-header">
//         <img className="site-logo" src={deliverooLogo} alt="Deliveroo logo" />
//       </header>
//       <div className="plat restaurant-intro">
//         <h2 className="restaurant-title">{data.restaurant.name}</h2>
//         <p className="restaurant-description">{data.restaurant.description}</p>
//       </div>
//       <section className="menu-section">
//         {data.categories.map((category, index) => {
//           return (
//             <div className="category-block" key={index}>
//               <div className="ctg">
//                 <h3 className="category-title">{category.name}</h3>
//               </div>

//               {category.meals.map((meals, index) => {
//                 // pourquoi on utilise plus data. ? //
//                 return (
//                   <container className="meal-list-item">
//                     <div className="box" key={index}>
//                       {/* <div className="title"> */}
//                       <p className="meal-title">{meals.title}</p>
//                       {/* </div> */}

//                       <p className="meal-description">{meals.description}</p>

//                       <div className="price">
//                         <p className="meal-price">{meals.price}</p>
//                       </div>
//                       <div className="popular">
//                         <p className="meal-popular">
//                           {meals.popular ? "popular" : ""}
//                         </p>
//                       </div>
//                       <div className="picture">
//                         <img
//                           className="meal-image"
//                           src={meals.picture}
//                           alt={meals.title}
//                         />
//                       </div>
//                     </div>
//                   </container>
//                 );
//               })}
//             </div>
//           );
//         })}
//       </section>
//     </main>
//   );
// }

// export default App;

import "./App.css";
// import d'axios pour aller chercher la data :
import axios from "axios";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Main from "./components/Main";

function App() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/");
        // console.log(response.data); // OK
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  return isLoading ? (
    <p>Loading...</p>
  ) : (
    <>
      <Header />
      <Main data={data} />
    </>
  );
}

export default App;
