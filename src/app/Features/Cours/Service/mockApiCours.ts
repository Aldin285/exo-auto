import { Injectable } from '@angular/core';
import { HttpClient, HttpInterceptor } from '@angular/common/http';
import { Cours } from '../Models/cours';
import { CreateModifyCoursDto } from '../Models/CreateModifyCoursDto';
import { Catgorie, Niveau } from '../Models/catégories';
import { CoursPedaDto } from '../Models/CoursPedaDto';
import { Observable } from 'rxjs';
import { HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class MockApiInterceptor implements HttpInterceptor {
  
   private cours: CoursPedaDto[] = [
    {    id: 1,
        title: 'Introduction to HTML',
        categorie: Catgorie.HTML,
        resumeCourt: 'Learn the basics of HTML.',
        details: 'This course covers the fundamentals of HTML including tags, attributes, and structure.',
        prerequis: 'Basic computer knowledge.',
        niveau: Niveau.DEBUTANT,
        PDF: [" intro_html.pdf", "html_reference.pdf"],
        annexe: [],
        media: [],
    },
    {    id: 2,
        title: 'CSS for Beginners',
        categorie: Catgorie.CSS,
        resumeCourt: 'Style your web pages with CSS.',
        details: 'This course introduces CSS concepts such as selectors, properties, and responsive design.',
        prerequis: 'Basic HTML knowledge.',
        niveau: Niveau.DEBUTANT,
        PDF: [],
        annexe: [],
        media: [],
    }
    ,    {    id: 3,
        title: 'JavaScript Essentials',
        categorie: Catgorie.JAVASCRIPT, 
        resumeCourt: 'Get started with JavaScript programming.',
        details: 'This course covers JavaScript basics including variables, functions, and DOM manipulation.',
        prerequis: 'Basic HTML and CSS knowledge.',
        niveau: Niveau.DEBUTANT,
        PDF: [],
        annexe: [],
        media: [],
    }
];

    private nextId: number = 4;

    // Extract ID from URL
     private extractId(url: string): number {
    const parts = url.split('/');
    return parseInt(parts[parts.length - 1], 10);
  }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        console.log(`MockApiInterceptor: request ${req.method} ${req.url}`);

        // Get All
        if (req.method === 'GET' && req.url.endsWith('/api/cours')) {
            console.log('MockApiInterceptor: Intercepted GET /api/cours');
            return of(
                new HttpResponse({
                    status: 200,
                    body: [...this.cours],
                })
            ).pipe();
        }

        // Get By Id
         if (req.method === 'GET' && req.url.includes('/api/cours/')) {
           const id = this.extractId(req.url);
            console.log(`MockApiInterceptor: Intercepted GET /api/cours/${id}`);
            const cours = this.cours.find(c => c.id === id);
            return of(
                new HttpResponse({
                    status: 200,
                    body: cours,
                })
            ).pipe(); 
        }

        // POST - Add Cours
         if (req.method === 'POST' && req.url.endsWith('/api/cours')) {
           console.log(`MockApiInterceptor: Intercepted POST /api/cours`, req.body);
            const newCoursDto:CoursPedaDto = {id: this.nextId++,...req.body};
            this.cours.push(newCoursDto)

            console.log("New cours from api mock: "+newCoursDto);

            return of(
                new HttpResponse({
                    status: 201,
                    body: newCoursDto,
                })
            ).pipe(); 
        }

        // PUT - Update Cours
         if (req.method === 'PUT' && req.url.includes('/api/cours/')) {
           const id = this.extractId(req.url);
            console.log(`MockApiInterceptor: Intercepted PUT /api/cours/${id}`, req.body);
            const index = this.cours.findIndex(c => c.id === id);

            if (index !== -1) {
                this.cours[index] = {...this.cours[index], ...req.body};
                console.log("Updated cours in api mock: "+this.cours[index]);
                return of(
                    new HttpResponse({
                        status: 200,
                        body: this.cours[index],
                    })
                ).pipe();
            }
        }

        // Delete
            if (req.method === 'DELETE' && req.url.includes('/api/cours/')) {
              const id = this.extractId(req.url);
              this.cours = this.cours.filter(c => c.id !== id);
              console.log(`MockApiInterceptor: Intercepted DELETE /api/cours/${id}`);
              return of(
                new HttpResponse({
                    status: 200,
                })
            ).pipe();
        }

        return next.handle(req);
    }

}