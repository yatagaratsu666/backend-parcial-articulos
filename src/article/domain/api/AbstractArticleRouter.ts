import { AbstractRouter } from "../../../api/API";

export default abstract class AbstractArticleRouter extends AbstractRouter{
    protected abstract routes(): void
}