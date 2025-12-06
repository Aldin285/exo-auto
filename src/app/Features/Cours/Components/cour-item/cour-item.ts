import { Component, EventEmitter, Input, output, Output } from '@angular/core';
import { Cours } from '../../Models/cours';
import { Catgorie } from '../../Models/catégories';
import { CoursPedaDto } from '../../Models/CoursPedaDto';
import { Niveau } from '../../Models/catégories';

@Component({
  selector: 'app-cour-item',
  imports: [],
  templateUrl: './cour-item.html',
  styleUrl: './cour-item.css',
})
export class CoursItem {

  @Input() cours : CoursPedaDto = {
     id: 1,
    title: '',
    categorie: Catgorie.HTML,
    resumeCourt: '',
    details: '',
    prerequis: '',
    niveau: Niveau.DEBUTANT,
    PDF: [],
    annexe: [],
    media: [],
  }

  HTML = Catgorie.HTML;
  CSS = Catgorie.CSS;
  JAVASCRIPT = Catgorie.JAVASCRIPT

  @Output() DetailClick = new EventEmitter();
  @Output()  ModifyClick= new EventEmitter();
  @Output()  DeleteClick= new EventEmitter();

  onDetailClick(id: number){
    console.log("Detail Clicked from child");
    this.DetailClick.emit(id);
  }
  onModifyClick(){
    this.ModifyClick.emit();
    console.log("Modify Clicked from child");
  }
  onDeleteClick(){
    this.DeleteClick.emit();
    console.log("Delete Clicked from child");
  }
}
