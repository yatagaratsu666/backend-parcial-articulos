import Person, { PersonInterface } from "../../../../shared/domain/abstracts/Person";

export default class Favorite extends Person {
    private userId: string;
    private articleId: number;
    private addedAt: Date;
    override isNull: boolean;

    constructor(fav: FavoriteInterface) {
        super(fav);
        this.userId = fav.userId;
        this.articleId = fav.articleId;
        this.addedAt = fav.addedAt ?? new Date();
        this.isNull = false;
    }

    getUserId = (): string => this.userId;
    setUserId = (id: string): void => { this.userId = id; }

    getArticleId = (): number => this.articleId;
    setArticleId = (id: number): void => { this.articleId = id; }

    getAddedAt = (): Date => this.addedAt;
    setAddedAt = (date: Date): void => { this.addedAt = date; }
}

export interface FavoriteInterface extends PersonInterface {
    userId: string;
    articleId: number;
    addedAt?: Date;
}