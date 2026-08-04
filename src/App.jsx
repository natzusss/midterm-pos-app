import { useState } from "react";
import { products, categories } from "./assets/data";
import {
  Cable,
  Headphones,
  Laptop,
  Mouse,
  Settings,
  TabletSmartphone,
} from "lucide-react";

function CategoryIcon({ category }) {
  if (!category) {
    return <Settings className="h-5 w-5 text-blue-600" />;
  }

  switch (category.icon) {
    case "mouse":
      return <Mouse className="h-5 w-5 text-blue-600" />;

    case "laptop":
      return <Laptop className="h-5 w-5 text-blue-600" />;

    case "tablet-smartphone":
      return <TabletSmartphone className="h-5 w-5 text-blue-600" />;

    case "headphones":
      return <Headphones className="h-5 w-5 text-blue-600" />;

    case "cable":
      return <Cable className="h-5 w-5 text-blue-600" />;

    default:
      return <Settings className="h-5 w-5 text-blue-600" />;
  }
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [amount, setAmount] = useState(0);
  const [purchaseList, setPurchaseList] = useState([]);
  const [productList, setProductList] = useState(products);
  const [error, setError] = useState("");

  const filteredProducts =
    selectedCategory === "all"
      ? productList
      : productList.filter(
          (product) => product.category === Number(selectedCategory)
        );

  const selectedProductData = productList.find(
    (product) => product.id === Number(selectedProduct)
  );

  const grandTotal = purchaseList.reduce((total, item) => {
    const discountedPrice =
      item.sellPrice * (1 - item.discount / 100);

    return total + discountedPrice * item.amount;
  }, 0);

  function handleCategoryChange(event) {
    setSelectedCategory(event.target.value);
    setSelectedProduct("");
    setAmount(0);
    setError("");
  }

  function handleProductChange(event) {
    setSelectedProduct(event.target.value);
    setAmount(0);
    setError("");
  }

  function handleAmountChange(event) {
    setAmount(Number(event.target.value));
    setError("");
  }

  function handleAddItem() {
    if (!selectedProductData) {
      setError("Please select a product.");
      return;
    }

    if (amount <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    if (amount > selectedProductData.inventory) {
      setError(
        `Not enough item, only ${selectedProductData.inventory} left`
      );
      return;
    }

    setPurchaseList((currentList) => {
      const existingItem = currentList.find(
        (item) => item.id === selectedProductData.id
      );

      if (existingItem) {
        return currentList.map((item) =>
          item.id === selectedProductData.id
            ? {
                ...item,
                amount: item.amount + amount,
              }
            : item
        );
      }

      return [
        ...currentList,
        {
          ...selectedProductData,
          amount,
        },
      ];
    });

    setProductList((currentProducts) =>
      currentProducts.map((product) =>
        product.id === selectedProductData.id
          ? {
              ...product,
              inventory: product.inventory - amount,
            }
          : product
      )
    );

    setError("");
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <section className="mx-auto max-w-6xl rounded-xl bg-white p-6 shadow-md">
        <div className="mb-5 flex flex-wrap items-center gap-x-12 gap-y-4">
          <div className="flex items-center gap-4">
            <label
              htmlFor="category"
              className="w-40 font-medium"
            >
              Select Category:
            </label>

            <select
              id="category"
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="w-72 rounded border border-gray-500 px-2 py-2"
            >
              <option value="all">All</option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-x-12 gap-y-4">
          <div className="flex items-center gap-4">
            <label
              htmlFor="product"
              className="w-40 font-medium"
            >
              Select Product:
            </label>

            <select
              id="product"
              value={selectedProduct}
              onChange={handleProductChange}
              className="w-72 rounded border border-gray-500 px-2 py-2"
            >
              <option value="">
                Please Select An Item
              </option>

              {filteredProducts.map((product) => (
                <option
                  key={product.id}
                  value={product.id}
                >
                  {product.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="amount"
              className="font-medium"
            >
              Amount:
            </label>

            <input
              id="amount"
              type="number"
              min="0"
              value={amount}
              onChange={handleAmountChange}
              disabled={!selectedProduct}
              className="w-24 rounded border border-gray-500 px-2 py-2 disabled:cursor-not-allowed disabled:bg-gray-300"
            />

            <button
              type="button"
              onClick={handleAddItem}
              disabled={!selectedProduct || amount <= 0}
              className="rounded bg-blue-600 px-5 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Add Item
            </button>

            {error && (
              <span className="text-sm font-medium text-red-600">
                {error}
              </span>
            )}
          </div>
        </div>

        <hr className="mb-4 border-gray-300" />

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-500 px-2 py-2 text-left">
                  #
                </th>

                <th className="border border-gray-500 px-2 py-2 text-left">
                  ID
                </th>

                <th className="border border-gray-500 px-2 py-2 text-left">
                  Item
                </th>

                <th className="border border-gray-500 px-2 py-2 text-left">
                  Category
                </th>

                <th className="border border-gray-500 px-2 py-2 text-left">
                  Price
                </th>

                <th className="border border-gray-500 px-2 py-2 text-left">
                  Discount
                </th>

                <th className="border border-gray-500 px-2 py-2 text-left">
                  Amount
                </th>

                <th className="border border-gray-500 px-2 py-2 text-left">
                  Total
                </th>
              </tr>
            </thead>

            <tbody>
              {purchaseList.map((item, index) => {
                const category = categories.find(
                  (categoryItem) =>
                    categoryItem.id === item.category
                );

                const discountedPrice =
                  item.sellPrice *
                  (1 - item.discount / 100);

                const subtotal =
                  discountedPrice * item.amount;

                return (
                  <tr key={item.id}>
                    <td className="border border-gray-500 px-2 py-2">
                      {index}
                    </td>

                    <td className="border border-gray-500 px-2 py-2">
                      {item.id}
                    </td>

                    <td className="border border-gray-500 px-2 py-2">
                      {item.title}
                    </td>

                    <td className="border border-gray-500 px-2 py-2">
                      <CategoryIcon category={category} />
                    </td>

                    <td className="border border-gray-500 px-2 py-2">
                      {item.sellPrice}
                    </td>

                    <td className="border border-gray-500 px-2 py-2">
                      {item.discount}%
                    </td>

                    <td className="border border-gray-500 px-2 py-2">
                      {item.amount}
                    </td>

                    <td className="border border-gray-500 px-2 py-2">
                      {Math.round(subtotal)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <hr className="mt-4 border-gray-300" />

        <p className="mt-4 font-medium">
          Total: {Math.round(grandTotal)}
        </p>
      </section>
    </main>
  );
}