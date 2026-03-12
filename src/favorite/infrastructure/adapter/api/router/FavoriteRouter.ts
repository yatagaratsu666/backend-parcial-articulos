import AbstractFavoriteRouter from "../../../../domain/api/AbstractFavoriteRouter";
import FavoriteController from "../controller/FavoriteController";
import authMiddleware from "../../../../../auth/infrastructure/adapter/api/middleware/AuthMiddleware";

export default class FavoriteRouter extends AbstractFavoriteRouter {

    constructor(
        private readonly favoriteController: FavoriteController,
    ) {
        super('/favorites');
        this.routes();
    }

    protected override routes = (): void => {
        this.addRoutes();
        this.removeRoutes();
        this.userRoutes();
    }

    private readonly addRoutes = (): void => {
        this.router.post('/:articleId', authMiddleware, this.favoriteController.addFavorite);
    }

    private readonly removeRoutes = (): void => {
        this.router.delete('/:articleId', authMiddleware, this.favoriteController.removeFavorite);
    }

    private readonly userRoutes = (): void => {
        this.router.get('/my-favorites', authMiddleware, this.favoriteController.getFavorites);
    }
}