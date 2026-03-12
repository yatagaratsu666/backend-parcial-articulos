import Favorite from "./Favorite";

export default class NullFavorite extends Favorite {
    constructor() {
        super({
            userId: "unknown",
            articleId: -1,
            addedAt: new Date(0),
            names: "Unknown",
            surnames: "Unknown"
        });
        this.isNull = true;
    }

    override setUserId = (_id: string): void => {
        throw new Error("Cannot modify userId of NullFavorite");
    }

    override setArticleId = (_id: number): void => {
        throw new Error("Cannot modify articleId of NullFavorite");
    }

    override setAddedAt = (_date: Date): void => {
        throw new Error("Cannot modify addedAt of NullFavorite");
    }
}