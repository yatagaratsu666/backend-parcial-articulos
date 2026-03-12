import AbstractArticleRouter from "../../../../domain/api/AbstractArticleRouter";
import ArticleRouter from "../router/ArticleRouter";
import ArticleController from "../controller/ArticleController";

import ArticleUseCase from "../../../../application/usecase/ArticleUseCase";
import SqliteArticleRepository from "../../../repository/SqliteArticleRepository";

import ArticleDBC from "../../../../../shared/infrastructure/dbc/article/ArticleDBC";

export default class ArticleRouterFactory {

  static readonly create = async (): Promise<AbstractArticleRouter> => {

    const articleDBC = await ArticleDBC.getInstance();

    const articleRepository = new SqliteArticleRepository(articleDBC);

    const articleUseCase = new ArticleUseCase(articleRepository);

    const articleController = new ArticleController(articleUseCase);

    const articleRouter = new ArticleRouter(articleController);

    return articleRouter;

  };

}