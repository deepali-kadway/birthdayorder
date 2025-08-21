import { Component, OnInit } from '@angular/core';
import { Task } from '../../interfaces/task';
import { TasksService } from '../../service/tasks-service';

@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class TasksComponent implements OnInit {
  tasks: Task[] = []; // Initialize as empty array
  
  constructor(private service: TasksService) {}

  ngOnInit() {
    // Use service call with mock data
    this.service.getTasks().subscribe((result: any) => {
      this.tasks = result.tasks as Task[];
      console.log('Tasks loaded from service:', this.tasks);
    })
  }
}
