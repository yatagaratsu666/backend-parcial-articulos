import { MovieFilter } from "../../domain/api/MovieFilter";
import Article from "../../domain/model/article/Article";
import NullArticle from "../../domain/model/article/NullArticle";
import ArticleUseCasePort from "../../domain/port/driver/usecase/ArticleUseCasePort";
import ArticleRepositoryPort from "../../domain/port/driven/adapter/ArticleRepositoryPort";

export default class ArticleUseCase implements ArticleUseCasePort {

    constructor(private readonly articleRepository: ArticleRepositoryPort) {}

    search = async (_filter: MovieFilter): Promise<Article[]> => {
        return await this.articleRepository.findAll();
    }

    getAll = async (): Promise<Article[]> => {
        return await this.articleRepository.findAll();
    }

    getById = async (id: string): Promise<Article> => {

        const article = await this.articleRepository.findById(Number(id));

        if (article.isNull) {
            return new NullArticle();
        }

        return article;
    }

    getByIdList = async (list: string[]): Promise<Article[]> => {

        const articles: Article[] = [];

        for (const id of list) {

            const article = await this.articleRepository.findById(Number(id));

            if (!article.isNull) {
                articles.push(article);
            }

        }

        return articles;
    }

}