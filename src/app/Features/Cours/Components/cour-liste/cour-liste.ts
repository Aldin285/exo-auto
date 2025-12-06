import { Component } from '@angular/core';
import { Catgorie } from '../../Models/catégories';
import { Cours } from '../../Models/cours';
import { CoursPedaDto } from '../../Models/CoursPedaDto';
import { CoursService } from '../../Service/service/cours-service';
import { Observable } from 'rxjs';
import { CoursItem } from '../cour-item/cour-item';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cour-liste',
  imports: [CoursItem, AsyncPipe],
  templateUrl: './cour-liste.html',
  styleUrl: './cour-liste.css',
})
export class CourListe {

  coursApi$: Observable<CoursPedaDto[]>;

  constructor(private coursService: CoursService, private router: Router) {
     
      // this.coursService.GetAllCours().subscribe();
       this.coursApi$ = this.coursService.cours$;
  }


  detailCours(id:number){
    console.log("Detail Clicked from parent");
    this.router.navigate([`/cours/${id}`]);
  }
  modifyCours(){
    console.log("Modify Clicked from parent");
  }
  deleteCours(){
    console.log("Delete Clicked from parent");
  }


}
