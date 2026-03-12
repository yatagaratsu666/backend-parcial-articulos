import { Response } from "express";
import FavoriteUseCasePort from "../../../../domain/port/driver/usecase/FavoriteUseCasePort";
import { AuthRequest } from "../../../../../auth/infrastructure/adapter/api/middleware/AuthMiddleware";

export default class FavoriteController {

  constructor(private readonly favoriteUseCase: FavoriteUseCasePort) {}

  readonly addFavorite = async (req: AuthRequest, res: Response) => {
    const userId = req.userId;
    const articleId = Number(req.params.articleId);

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!articleId) {
      return res.status(400).json({ error: "Article ID is required" });
    }

    try {
      const favorite = await this.favoriteUseCase.add(userId, articleId);
      res.status(201).json(favorite);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  };

  readonly removeFavorite = async (req: AuthRequest, res: Response) => {
    const userId = req.userId;
    const articleId = Number(req.params.articleId);

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!articleId) {
      return res.status(400).json({ error: "Article ID is required" });
    }

    try {
      const success = await this.favoriteUseCase.remove(userId, articleId);
      res.status(200).json({ success });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  };

  readonly getFavorites = async (req: AuthRequest, res: Response) => {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const favorites = await this.favoriteUseCase.getByUser(userId);
      res.status(200).json(favorites);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  };
}