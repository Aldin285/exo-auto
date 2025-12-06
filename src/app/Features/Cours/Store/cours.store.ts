import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { take, tap, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { CoursPedaDto } from '../Models/CoursPedaDto';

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
    console.log('Get Cours By Id from Store (sync):', cours);
    return cours;
  }

}