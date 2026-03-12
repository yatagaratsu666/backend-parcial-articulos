import Article from "./Article";

export default class NullArticle extends Article {
    constructor(){
        super({
            names: "Unknown",
            surnames: "Unknown",
            id: -1,
            image: "",
            name: "Unknown article",
            qualification: 0,
            seller: "Unknown seller",
            isFavorited: false
        })
        this.isNull = true
    }

    override setName = (_name: String): void => {
        throw new Error("Cannot modify name of NullArticle");
    }

    override setSeller = (_seller: String): void => {
        throw new Error("Cannot modify seller of NullArticle");
    }

    override setQualification = (_qualification: number): void => {
        throw new Error("Cannot modify qualification of NullArticle");
    }
    
    override setImage = (_image: String): void => {
        throw new Error("Cannot modify image of NullArticle");
    }
}