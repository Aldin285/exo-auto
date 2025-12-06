import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cours } from '../../Models/cours';
import { CreateModifyCoursDto } from '../../Models/CreateModifyCoursDto';
import { Observable } from 'rxjs';
import { CoursPedaDto } from '../../Models/CoursPedaDto';

@Injectable({
  providedIn: 'root',
})
export class CoursApiService {
  
  constructor(private http: HttpClient) {}


  
  GetAllCoursAPi(): Observable<CoursPedaDto[]> {
    return this.http.get<CoursPedaDto[]>('/api/cours');
  }

  GetByIdAPi(id: number): Observable<CoursPedaDto> {
    return this.http.get<CoursPedaDto>(`/api/cours/${id}`);
  }

  AddCoursApi(cours: CreateModifyCoursDto): Observable<CreateModifyCoursDto> {
    return this.http.post<CreateModifyCoursDto>('/api/cours', cours);
  }
  DeleteCoursAPi(id: number): Observable<void> {
    return this.http.delete<void>(`/api/cours/${id}`);
  }
  UpdateCoursAPi(id: number, cours: CreateModifyCoursDto): Observable<CreateModifyCoursDto> {
    return this.http.put<CreateModifyCoursDto>(`/api/cours/${id}`, cours);
  }
}
