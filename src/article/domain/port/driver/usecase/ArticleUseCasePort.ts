import { MovieFilter } from "../../../api/MovieFilter";
import Article from "../../../model/article/Article";

export default interface ArticleUseCasePort {
  search: (filter: MovieFilter) => Promise<Article[]>;
  getById: (id: string) => Promise<Article>;
  getAll: () => Promise<Article[]>;
}
