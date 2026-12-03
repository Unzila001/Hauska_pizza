export const ALL_CATEGORY = "All pizzas";
export const DRINKS_CATEGORY = "Drinks";

const categoryLabels = {
  BestSellers: "Best sellers",
  Vegetarian: "Vegetarian",
  "Something different": "Something different",
  Drinks: "Drinks",
};

// Keep the original categories first, then add new categories alphabetically
const preferredOrder = ["BestSellers", "Vegetarian", "Something different"];

export function getCategoryLabel(category) {
  return categoryLabels[category] ?? category;
}

export function getPizzaCategories(pizzas) {
  const categories = [
    ...new Set(
      pizzas
        .map((pizza) => String(pizza.category ?? "").trim())
        .filter(
          (category) => Boolean(category) && category !== DRINKS_CATEGORY,
        ),
    ),
  ];

  return categories.sort((left, right) => {
    const leftIndex = preferredOrder.indexOf(left);
    const rightIndex = preferredOrder.indexOf(right);

    if (leftIndex === -1 && rightIndex === -1) {
      return left.localeCompare(right);
    }

    if (leftIndex === -1) return 1;
    if (rightIndex === -1) return -1;

    return leftIndex - rightIndex;
  });
}

export function getMenuCategories(pizzas) {
  return [
    { label: "All items", value: ALL_CATEGORY },
    ...getPizzaCategories(pizzas).map((category) => ({
      label: getCategoryLabel(category),
      value: category,
    })),
    { label: "Drinks", value: DRINKS_CATEGORY },
  ];
}
