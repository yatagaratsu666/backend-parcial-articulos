import Favorite from "../../domain/model/favorite/Favorite";
import FavoriteRepositoryPort from "../../domain/port/driven/adapter/FavoriteRepositoryPort";
import ArticleUseCasePort from "../../../article/domain/port/driver/usecase/ArticleUseCasePort";
import UserRepositoryPort from "../../../auth/domain/port/driven/adapter/repository/UserRepositoryPort";

export default class FavoriteUseCase {

    constructor(
        private readonly favoriteRepository: FavoriteRepositoryPort,
        private readonly articleUseCase: ArticleUseCasePort,
        private readonly userRepository: UserRepositoryPort
    ) {}

    readonly getAll = async (): Promise<Favorite[]> => {
        return await this.favoriteRepository.findAll();
    };

    readonly getByUser = async (userId: string): Promise<Favorite[]> => {
        return await this.favoriteRepository.findByUser(userId);
    };

readonly add = async (userId: string, articleId: number): Promise<Favorite> => {
    const article = await this.articleUseCase.getById(articleId.toString());
    if (article.isNull) {
        throw new Error("Article not found in DB");
    }

    const user = await this.userRepository.findById(userId);
    if (!user) {
        throw new Error("User not found in DB");
    }
    const existing = await this.favoriteRepository.findByUserAndArticle(userId, articleId);
    if (!existing.isNull) {
        return existing;
    }
    const favorite = new Favorite({
        userId,
        articleId,
        names: user.getNames(),
        surnames: user.getSurname()
    });

    return await this.favoriteRepository.add(favorite);
};

    readonly remove = async (userId: string, articleId: number): Promise<boolean> => {
        const existing = await this.favoriteRepository.findByUserAndArticle(userId, articleId);
        if (existing.isNull) return false;
        return await this.favoriteRepository.remove(userId, articleId);
    };
}