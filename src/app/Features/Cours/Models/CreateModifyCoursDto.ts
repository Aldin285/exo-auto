import { Catgorie } from "./catégories";
import { Niveau } from "./catégories";


 export interface CreateModifyCoursDto {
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