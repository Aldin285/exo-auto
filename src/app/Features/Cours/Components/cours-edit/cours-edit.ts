import { Component, OnInit } from '@angular/core';
import { CoursService } from '../../Service/service/cours-service';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Catgorie, Niveau } from '../../Models/catégories';
import { CreateModifyCoursDto } from '../../Models/CreateModifyCoursDto';
import { CoursPedaDto } from '../../Models/CoursPedaDto';
import { Observable } from 'rxjs';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ValidationError } from '@angular/forms/signals';

@Component({
  selector: 'app-cours-edit',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cours-edit.html',
  styleUrl: './cours-edit.css',
})
export class CoursEdit implements OnInit {

  cours$: Observable<CoursPedaDto[]>;
  id!:number
  findCoursById$!: CoursPedaDto;
  groupForm!: FormGroup;
  errorMessage!: string;

  constructor(private service: CoursService, private route: ActivatedRoute, private router: Router) {
    this.cours$ = this.service.cours$
    console.log("Cours Observable in edit component:", this.cours$);
  }

  ngOnInit(){
    this.id = this.route.snapshot.params['id'];
    console.log("Editing cours with id:", this.id);

   this.service.GetByIdCours(this.id).subscribe({
      next: (c: CoursPedaDto) => { this.findCoursById$ = c;
       },
      error: (err) => { console.error(err); }
    });

    // console.log("Initializing form with cours:", this.findCoursById$);
     this.groupForm = new FormGroup({
      titre : new FormControl(this.findCoursById$.title, Validators.required),
      categorie : new FormControl(this.findCoursById$.categorie, Validators.required),
      detail : new FormControl(this.findCoursById$.details, Validators.required),
      prerequis : new FormControl(this.findCoursById$.prerequis, Validators.required),
      niveau : new FormControl(this.findCoursById$.niveau, Validators.required),
      resumeCourt : new FormControl(this.findCoursById$.resumeCourt, Validators.required)
    },{validators: this.CheckNewContent() } );

  }

  CheckNewContent(): ValidatorFn {

    return (controle: AbstractControl ): ValidationErrors | null => {
    const titre = controle.get('titre')?.value.trim();
    const detail = controle.get('detail')?.value.trim();
    const prerequis = controle.get('prerequis')?.value.trim();
    const resumeCourt = controle.get('resumeCourt')?.value.trim();
    const categorie: Catgorie = controle.get('categorie')?.value;
    const niveau: Niveau = controle.get('niveau')?.value;

    if (titre === this.findCoursById$.title &&
        detail === this.findCoursById$.details &&
        prerequis === this.findCoursById$.prerequis &&
        resumeCourt === this.findCoursById$.resumeCourt &&
        categorie === this.findCoursById$.categorie &&
        niveau === this.findCoursById$.niveau) {
      return { NoChanges: true };
    }
    return null;
  }
  }
 

  HTML = Catgorie.HTML;
  CSS = Catgorie.CSS;
  JAVASCRIPT = Catgorie.JAVASCRIPT;

  DEBUTANT = Niveau.DEBUTANT;
  INTERMEDIAIRE = Niveau.INTERMEDIAIRE;
  AVANCE = Niveau.AVANCE;

  EditCours() {

    const updatedCours:CreateModifyCoursDto = {
      title: this.groupForm.value.titre!,
      categorie: this.groupForm.value.categorie!,
      resumeCourt: this.groupForm.value.resumeCourt!,
      details: this.groupForm.value.detail!,
      prerequis: this.groupForm.value.prerequis!,
      niveau: this.groupForm.value.niveau!,
      PDF: [],
      annexe: [],
      media: [],
    };

    console.log('Updated Cours from component:', updatedCours);
    this.service.UpdateCours(this.id, updatedCours).subscribe({
      next: () => {
        console.log('Cours updated successfully');
        // Rafraichi la liste des cours
        this.service.GetAllCours().subscribe();
        // Optionally, navigate back to the cours list or detail view
         this.router.navigate([`/cours`]);
         this.errorMessage = '';
      },
      error: (err) => {
        console.error('Error updating cours:', err);
        this.errorMessage = 'Failed to update cours. Please try again later. Details: ' + err.message;
      }
    });

    // this.service.AddCours(updatedCours).subscribe();
  }
}
