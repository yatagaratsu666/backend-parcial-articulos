import AbstractArticleRouter from "../../../../domain/api/AbstractArticleRouter";
import ArticleController from "../controller/ArticleController";

export default class ArticleRouter extends AbstractArticleRouter {

    constructor(
        private readonly articleController: ArticleController,
    ){
        super('/article-data')
        this.routes()
    }

    protected override routes = (): void => {
        this.movieRoutes()
        this.listRoutes()
    }

    private readonly movieRoutes = (): void =>{
        this.router.get('/article/:id', this.articleController.getById)
    }

    private readonly listRoutes = (): void =>{
        this.router.get('/list', this.articleController.getAll)
    }

}