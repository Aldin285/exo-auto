import { Injectable } from '@angular/core';
import { CoursApiService } from '../apiService/cours-api-service';
import { CoursStore } from '../../Store/cours.store';
import { BehaviorSubject, tap } from 'rxjs';
import { Observable } from 'rxjs';
import { CoursPedaDto } from '../../Models/CoursPedaDto';
import { CreateModifyCoursDto } from '../../Models/CreateModifyCoursDto';

@Injectable({
  providedIn: 'root',
})
export class CoursService {

  constructor(private apiService: CoursApiService, private coursStore: CoursStore) {

    this.cours$ = this.coursStore.cours$;
    this.GetAllCours().subscribe();
   }

    cours$:Observable<CoursPedaDto[]>;

    GetAllCours(){
      console.log("Get All Cours from Service");
      return this.apiService.GetAllCoursAPi().pipe(
        tap((cours)=>{this.coursStore.setCours(cours)})
      )
    }

    GetByIdCours(id: number): Observable<CoursPedaDto>{
       return this.apiService.GetByIdAPi(id).pipe(
        tap((cours)=>{this.coursStore.getCoursById(cours.id)})
       );
    }

    AddCours(cours: CreateModifyCoursDto){
      return this.apiService.AddCoursApi(cours).pipe(
        tap((newCours) => { this.coursStore.AddCours(newCours); })
      );
    }

    UpdateCours(id: number, cours: CreateModifyCoursDto){
      return this.apiService.UpdateCoursAPi(id, cours).pipe(
        tap((updatedCours) => { this.coursStore.UpdateCours(id,updatedCours); })
      );
    }

    deleteCours(id: number){
      return this.apiService.DeleteCoursAPi(id).pipe(
        tap(() => {this.coursStore.DeleteCours(id);})
      );
    }

}
