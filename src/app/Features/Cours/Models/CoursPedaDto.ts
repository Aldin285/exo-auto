import { Catgorie } from "./catégories";
import { Niveau } from "./catégories";


 export interface CoursPedaDto {
    id: number;
    title: string;
    categorie: Catgorie;
    resumeCourt: string;
    details: string;
    prerequis: string;
    niveau : Niveau;
    PDF: string[];
    annexe: string[];
    media: string[];
}