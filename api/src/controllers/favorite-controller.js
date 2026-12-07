import { z } from "zod";

const menuItemIdSchema = z.coerce.number().int().positive();

export class FavoriteController {
  #favoriteService;

  constructor(favoriteService) {
    this.#favoriteService = favoriteService;
  }

  list = async (req, res) => {
    const favoriteIds = await this.#favoriteService.list(
      res.locals.user?.sub,
    );

    return res.json({ favoriteIds });
  };

  add = async (req, res) => {
    const menuItemId = menuItemIdSchema.parse(req.params.menuItemId);
    const favoriteIds = await this.#favoriteService.add(
      res.locals.user?.sub,
      menuItemId,
    );

    return res.status(201).json({ favoriteIds });
  };

  remove = async (req, res) => {
    const menuItemId = menuItemIdSchema.parse(req.params.menuItemId);
    const favoriteIds = await this.#favoriteService.remove(
      res.locals.user?.sub,
      menuItemId,
    );

    return res.json({ favoriteIds });
  };
}
