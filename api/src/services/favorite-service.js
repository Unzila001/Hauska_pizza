import { ApiError } from "../errors/api-error.js";

export class FavoriteService {
  #favoriteModel;
  #menuModel;

  constructor(favoriteModel, menuModel) {
    this.#favoriteModel = favoriteModel;
    this.#menuModel = menuModel;
  }

  list(userId) {
    return this.#favoriteModel.listForUser(userId);
  }

  async add(userId, menuItemId) {
    const item = await this.#menuModel.findById(menuItemId);

    if (!item) {
      throw ApiError.notFound("Menu item not found.");
    }

    await this.#favoriteModel.add(userId, menuItemId);

    return this.list(userId);
  }

  async remove(userId, menuItemId) {
    await this.#favoriteModel.remove(userId, menuItemId);

    return this.list(userId);
  }
}
