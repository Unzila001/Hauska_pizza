import { ApiError } from "../errors/api-error.js";

export class MenuService {
  #menuModel;

  constructor(menuModel) {
    this.#menuModel = menuModel;
  }

  async getMenu() {
    const items = await this.#menuModel.listAll();

    return {
      items,
      pizzas: items.filter((item) => item.itemType === "Pizza"),
      drinks: items.filter((item) => item.itemType === "Drink"),
    };
  }

  createItem(details) {
    return this.#menuModel.create(details);
  }

  async updateItem(id, details) {
    const item = await this.#menuModel.update(id, details);

    if (!item) {
      throw ApiError.notFound("Menu item not found.");
    }

    return item;
  }

  async deleteItem(id) {
    const removed = await this.#menuModel.remove(id);

    if (!removed) {
      throw ApiError.notFound("Menu item not found.");
    }
  }
}
