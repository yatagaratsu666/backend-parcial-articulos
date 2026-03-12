import ArticleDBC from "../../../shared/infrastructure/dbc/article/ArticleDBC";
import Article from "../../domain/model/article/Article";
import NullArticle from "../../domain/model/article/NullArticle";
import ArticleRepositoryPort from "../../domain/port/driven/adapter/ArticleRepositoryPort";

export default class SqliteArticleRepository implements ArticleRepositoryPort {

  constructor(private readonly articleDBC: ArticleDBC) {}

  readonly findById = async (id: number): Promise<Article | NullArticle> => {

    const articleData = await this.articleDBC.findArticleById(id);

    if (!articleData) {
      return new NullArticle();
    }

    return new Article({
      id: articleData.id,
        image: articleData.image,
      names: articleData.names,
      surnames: articleData.surnames,
      name: articleData.name,
      seller: articleData.seller,
      qualification: articleData.qualification,
      isFavorited: articleData.is_favorited === 1
    });
  };

  readonly findAll = async (): Promise<Article[]> => {

    const articlesData = await this.articleDBC.getAllArticles();

    return articlesData.map((articleData: any) =>
      new Article({
        id: articleData.id,
        image: articleData.image,
        names: articleData.names,
        surnames: articleData.surnames,
        name: articleData.name,
        seller: articleData.seller,
        qualification: articleData.qualification,
        isFavorited: articleData.is_favorited === 1
      })
    );
  };
}