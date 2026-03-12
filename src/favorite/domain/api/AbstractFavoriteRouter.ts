import { AbstractRouter } from "../../../api/API";

export default abstract class AbstractFavoriteRouter extends AbstractRouter{
    protected abstract routes(): void
}