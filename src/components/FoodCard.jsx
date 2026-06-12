function FoodCard(props) {
  return (
    <div className="food-card">
      <img src={props.image} alt={props.name} />
      <div className="food-content">
        {props.bestseller && <span className="badge">🔥 อาหารขายดี</span>}
        <h2>{props.name}</h2>
        <p>ประเภท: {props.type}</p>
        <p>ราคา: {props.price} บาท</p>
        <p>คะแนน: {props.rating}</p>
        <button className="order-btn">สั่งเลย</button>
      </div>
    </div>
  );
}

export default FoodCard;