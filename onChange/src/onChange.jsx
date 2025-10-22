//onchange handler often used in forms elements like
//input> <textarea> <select> <radio>
//triggres a function every time the value of the input changes
import React, { useState } from "react";
function SimpleComponent() {
  const [name, setName] = useState("Guest!");
  const [quantity, setQuantity] = useState(0);
  const [comment, setComment] = useState("");
  const [payment, setPayment] = useState("not selected");
  const [shipping, setShipping] = useState();

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleQuantityChange(event) {
    setQuantity(event.target.value);
  }

  function handleComment(event) {
    setComment(event.target.value);
  }

  function handlePayment(event) {
    setPayment(event.target.value);
  }

  function handleshipping(event) {
    setShipping(event.target.value);
  }
  return (
    <div>
      <input type="text" value={name} onChange={handleNameChange} />
      <p>Name:{name}</p>

      <input value={quantity} onChange={handleQuantityChange} type="number" />
      <p>Quantity:{quantity}</p>

      <textarea
        placeholder="enter delivery instructions"
        value={comment}
        onChange={handleComment}
      />
      <p>comment:{comment}</p>

      <select value={payment} onChange={handlePayment}>
        <option value=""> select and option</option>
        <option value="Visa"> Visa</option>
        <option value="MasterCard"> MasterCard</option>
        <option value="Giftcard"> Giftcard</option>
      </select>
      <p>Payment:{payment}</p>

      <label>
        <input
          type="radio"
          value="Pick up"
          checked={shipping === "pick up"}
          onChange={handleshipping}
        />
        Pick up
      </label>

      <label>
        <input
          type="radio"
          value="Delivery"
          checked={shipping === "Delivery"}
          onChange={handleshipping}
        />
        Delivery
      </label>
      <p>Shipping:{shipping}</p>
    </div>
  );
}
export default SimpleComponent;
