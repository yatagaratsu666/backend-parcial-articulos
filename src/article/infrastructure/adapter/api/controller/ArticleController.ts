import { Request, Response } from "express";
import ArticleUseCasePort from "../../../../domain/port/driver/usecase/ArticleUseCasePort";
import AbstractArticleController from "../../../../domain/api/AbstractArticleController";

export default class ArticleController extends AbstractArticleController {

  constructor(private readonly articleUseCase: ArticleUseCasePort) {
    super();
  }

  readonly getById = async (req: Request, res: Response): Promise<void> => {

    const { id } = req.params;

    try {

      const article = await this.articleUseCase.getById(id);

      if (article.isNull) {
        res.status(this.HTTPStatusCode.NOT_FOUND).json({ error: "Article not found" });
        return;
      }

      res.status(this.HTTPStatusCode.OK).json(article);

    } catch (error) {

      console.error("Internal Server Error:", error);

      res
        .status(this.HTTPStatusCode.INTERNAL_SERVER_ERROR)
        .json({ error: "Internal Server Error" });

    }

  };

  readonly search = async (req: Request, res: Response): Promise<void> => {

    try {

      const articles = await this.articleUseCase.search(req.query);

      res.status(this.HTTPStatusCode.OK).json({ articles });

    } catch (error) {

      console.error("Internal Server Error:", error);

      res
        .status(this.HTTPStatusCode.INTERNAL_SERVER_ERROR)
        .json({ error: "Internal Server Error" });

    }

  };

    readonly getAll = async (_req: Request, res: Response): Promise<void> => {

    try {

      const articles = await this.articleUseCase.search({});

      res
        .status(this.HTTPStatusCode.OK)
        .json({ articles });

    } catch (error) {

      console.error("Internal Server Error:", error);

      res
        .status(this.HTTPStatusCode.INTERNAL_SERVER_ERROR)
        .json({ error: "Internal Server Error" });

    }

  };

}