import { HttpClient, HttpHeaderResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Task } from '../interfaces/task';

@Injectable({
  providedIn: 'root'
})
export class TasksService {
  
  constructor(private http: HttpClient) {}

  getTasks(): Observable<{tasks: Task[]}> {
    // Mock data for testing - replace with real HTTP call when backend is ready
    const mockTasks: Task[] = [
      {
        title: "watching the game",
        description: "an important match",
        date: "2020-04-03",
        time: "01:03:00",
        priority_level: "Low",
        category: "spare time",
        progress_level: "Not Started"
      },
      {
        title: "Complete project",
        description: "Finish the Angular task app",
        date: "2025-08-21",
        time: "10:00:00",
        priority_level: "High",
        category: "work",
        progress_level: "In Progress"
      },
      {
        title: "Buy groceries",
        description: "Get ingredients for dinner",
        date: "2025-08-22",
        time: "14:00:00",
        priority_level: "Medium",
        category: "personal",
        progress_level: "Not Started"
      }
    ];

    // Return mock data as Observable (simulating HTTP response)
    return of({ tasks: mockTasks });
    
    // Uncomment below line when you have a real backend:
    // const headers = new HttpHeaders({'Content-Type': 'application/json', 'Accept': 'application/json'});
    // const options = {headers: headers}
    // return this.http.get<{tasks: Task[]}>('http://localhost:3000/tasks/get_all', options)
  }

}
