import { z } from "zod";
import {
  createMenuItemSchema,
  updateMenuItemSchema,
} from "../schemas/menu-schema.js";

const menuItemIdSchema = z.coerce.number().int().positive();

export class MenuController {
  #menuService;

  constructor(menuService) {
    this.#menuService = menuService;
  }

  getMenu = async (req, res) => {
    const menu = await this.#menuService.getMenu();

    return res.json(menu);
  };

  createItem = async (req, res) => {
    const details = createMenuItemSchema.parse(req.body ?? {});
    const item = await this.#menuService.createItem(details);

    return res.status(201).json({ item });
  };

  updateItem = async (req, res) => {
    const id = menuItemIdSchema.parse(req.params.id);
    const details = updateMenuItemSchema.parse(req.body ?? {});
    const item = await this.#menuService.updateItem(id, details);

    return res.json({ item });
  };

  deleteItem = async (req, res) => {
    const id = menuItemIdSchema.parse(req.params.id);
    await this.#menuService.deleteItem(id);

    return res.status(204).end();
  };
}
