import { Catgorie } from "./catégories";


 export interface Cours {
    id: number;
    title: string;
    catégorie: Catgorie;
    resumeCourt: string;
}