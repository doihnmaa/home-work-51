import { useState } from "react";
import { FaTrash, FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";

export default function ProductList() {
  const [products, setProducts] = useState([
    { id: 1, name: "Яблука" },
    { id: 2, name: "Молоко" },
  ]);

  const [inputValue, setInputValue] = useState("");

  const addProduct = () => {
    if (!inputValue.trim()) {
      toast.warning("Назва продукту не може бути пустою!");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: inputValue,
    };

    setProducts([...products, newProduct]);
    toast.success("Продукт додано");
    setInputValue("");
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
    toast.error("Продукт видалено");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>🛒 Список продуктів</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Введіть назву продукту"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={addProduct}>
          <FaPlus /> Додати
        </button>
      </div>

      <ul>
        {products.map((product) => (
          <li
            key={product.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "250px",
            }}
          >
            {product.name}

            <button onClick={() => deleteProduct(product.id)}>
              <FaTrash />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
