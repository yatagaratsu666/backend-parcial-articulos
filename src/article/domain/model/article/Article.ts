import Person, { PersonInterface } from "../../../../shared/domain/abstracts/Person";

export default class Article extends Person{
    private id: number;
    private image: string;
    private name: String;
    private seller: String;
    private qualification: number;
    override isNull: boolean;

    constructor(director: ArticleInterface) {
        super(director)
        this.id = director.id;
        this.image = director.image;
        this.name = director.name;
        this.seller = director.seller;
        this.qualification = director.qualification;
        this.isNull = false;
    }

    getName = (): String => this.name

    setName = (name: String): void => {
        this.name = name
    }

    getSeller = (): String => this.seller

    setSeller = (seller: String): void => {
        this.seller = seller
    }

    getQualification = (): number => this.qualification

    setQualification = (qualification: number): void => {
        this.qualification = qualification
    }

    getid = (): number => this.id

    setId = (id: number): void =>{
        this.id = id;
    }

    getImage =(): string => this.image
    
    setImage = (image: string): void => {
        this.image = image;
    }
}

export interface ArticleInterface extends PersonInterface {
    id: number
    image: string
    name: String
    seller: String
    qualification: number
    isFavorited: boolean
}