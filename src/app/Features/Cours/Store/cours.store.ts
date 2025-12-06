import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { take, tap, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { CoursPedaDto } from '../Models/CoursPedaDto';
import { CreateModifyCoursDto } from '../Models/CreateModifyCoursDto';

@Injectable({
  providedIn: 'root',
})
export class CoursStore {

  nextId: number = 4;

  private readonly coursSubject = new BehaviorSubject<CoursPedaDto[]>([]);
  cours$:Observable<CoursPedaDto[]> = this.coursSubject.asObservable();

  setCours(cours: CoursPedaDto[]) {
    // console.log('Définition des cours dans store', cours);
    this.coursSubject.next([...cours]);
  }

  getCoursById(id: number) {
    // synchronous lookup from the current cached array (may be empty if not yet set)
    const current = this.coursSubject.getValue();
    const cours = current.find(c => c.id === id) ?? null;
    // console.log('Get Cours By Id from Store (sync):', cours);
    return cours;
  }

  AddCours(cours: CreateModifyCoursDto){
    const current = this.coursSubject.getValue();
    const newCours: CoursPedaDto = {
      id: this.nextId++,
      title: cours.title,
      categorie: cours.categorie,
      resumeCourt: cours.resumeCourt,
      details: cours.details,
      prerequis: cours.prerequis,
      niveau: cours.niveau,
      PDF:cours.PDF,
      annexe: cours.annexe,
      media: cours.media,
    };
    this.coursSubject.next([...current, newCours]);
    console.log('Cours added to Store:', newCours);
  }

  UpdateCours(id: number, cours: CreateModifyCoursDto){
    console.log("Updating cours in store ");
    const current = this.coursSubject.getValue();
    this.coursSubject.next(
      current.map(c => 
        c.id === id ? {
          id: c.id,
          title: cours.title,
          categorie: cours.categorie,
          resumeCourt: cours.resumeCourt,
          details: cours.details,
          prerequis: cours.prerequis,
          niveau: cours.niveau,
          PDF:cours.PDF,
          annexe: cours.annexe,
          media: cours.media,
        } : c
      )
    );
  }

  DeleteCours(id: number){
    const current = this.coursSubject.getValue();
    this.coursSubject.next(
      current.filter(c => c.id !== id)
    );
  }

}