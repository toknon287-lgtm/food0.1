import "./App.css";
import foods from "./data/foods";
import FoodCard from "./components/FoodCard";

function App() {
  return (
    <div className="container">
      <h1 className="title">รายการอาหารโปรดของฉัน</h1>
      <p className="subtitle">แสดงข้อมูลด้วย React Props, map และ Component</p>
      <div className="food-list">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            name={food.name}
            type={food.type}
            price={food.price}
            rating={food.rating}
            bestseller={food.bestseller}
            image={food.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;