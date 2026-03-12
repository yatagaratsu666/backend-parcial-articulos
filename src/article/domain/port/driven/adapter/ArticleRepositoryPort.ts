import Article from "../../../model/article/Article";
import NullArticle from "../../../model/article/NullArticle";

export default interface ArticleRepositoryPort {
  findAll(): Promise<Article[]>;
  findById(id: number): Promise<Article | NullArticle>;
}