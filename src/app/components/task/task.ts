import { Component, OnInit, Input } from '@angular/core';
import { Task } from '../../interfaces/task';


@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class TaskComponent implements OnInit{
  @Input() task!: Task;
  
  constructor() {
    
  }

  ngOnInit() {
    // Test case sensitivity by changing priority level to different cases
    // Uncomment only ONE line at a time to test:
    
    // this.task.priority_level = "low";     // lowercase - should show gray header
    // this.task.priority_level = "HIGH";    // uppercase - should show yellow header  
    // this.task.priority_level = "Medium";  // proper case - should show dark header
    this.task.priority_level = "critical"; // lowercase - should show red header
    
    console.log('Task priority level:', this.task.priority_level);
  }

}
