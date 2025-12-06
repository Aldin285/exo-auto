import { Component } from '@angular/core';
import { CoursService } from '../../Service/service/cours-service';
import { Observable } from 'rxjs';
import { CoursPedaDto } from '../../Models/CoursPedaDto';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cours-detail',
  imports: [ RouterLink],
  templateUrl: './cours-detail.html',
  styleUrl: './cours-detail.css',
})
export class CoursDetail {

  id!: number;
  lesson!: CoursPedaDto;
  coursById$!: Observable<CoursPedaDto>;

  constructor(private service: CoursService, private route: ActivatedRoute) {}



  ngOnInit(){
    this.id = this.route.snapshot.params['id'];

    this.service.GetByIdCours(this.id).subscribe({
      next: (c: CoursPedaDto) => { this.lesson = c;
        // console.log("Cours fetched in detail:", c);
       },
      error: (err) => { console.error(err); }
    });

    this.coursById$ = this.service.GetByIdCours(this.id);
    console.log("CoursById$ Observable:", this.coursById$);
    
    
  }


      //  coursById$: Observable<CoursPedaDto>;
      //  coursById$!: CoursPedaDto;

}
