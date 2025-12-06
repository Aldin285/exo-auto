import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Niveau, Catgorie } from '../../Models/catégories';
import { CreateModifyCoursDto } from '../../Models/CreateModifyCoursDto';
import { CoursService } from '../../Service/service/cours-service';

@Component({
  selector: 'app-cours-add',
  imports: [ReactiveFormsModule],
  templateUrl: './cours-add.html',
  styleUrl: './cours-add.css',
})
export class CoursAdd {


  constructor(private service: CoursService) {}

  groupForm = new FormGroup({
      titre : new FormControl('', Validators.required),
      categorie : new FormControl(Catgorie.HTML, Validators.required),
      detail : new FormControl('', Validators.required),
      prerequis : new FormControl('', Validators.required),
      niveau : new FormControl(Niveau.DEBUTANT, Validators.required),
      resumeCourt : new FormControl('', Validators.required),
    });

  HTML = Catgorie.HTML;
  CSS = Catgorie.CSS;
  JAVASCRIPT = Catgorie.JAVASCRIPT;

  DEBUTANT = Niveau.DEBUTANT;
  INTERMEDIAIRE = Niveau.INTERMEDIAIRE;
  AVANCE = Niveau.AVANCE;

  AddCours() {

    const newCours:CreateModifyCoursDto = {
      title: this.groupForm.value.titre!.trim(),
      categorie: this.groupForm.value.categorie!,
      resumeCourt: this.groupForm.value.resumeCourt!.trim(),
      details: this.groupForm.value.detail!.trim(),
      prerequis: this.groupForm.value.prerequis!.trim(),
      niveau: this.groupForm.value.niveau!,
      PDF: [],
      annexe: [],
      media: [],
    };

    console.log('New Cours from component:', newCours);
    this.service.AddCours(newCours).subscribe();
  }

}
