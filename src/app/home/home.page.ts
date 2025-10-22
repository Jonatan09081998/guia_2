import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, AsyncPipe]
})
export class HomePage {
  students$ = this.auth.getStudents();
  newStudent = { name: '', age: '' };
  editingId: string | null = null;

  constructor(private auth: AuthService) {}

  saveStudent() {
    if (!this.newStudent.name.trim()) {
      alert('Por favor, ingresa un nombre.');
      return;
    }
    const ageNum = Number(this.newStudent.age);
    if (isNaN(ageNum) || ageNum <= 0) {
      alert('Por favor, ingresa una edad válida.');
      return;
    }

    if (this.editingId) {
      this.auth.updateStudent(this.editingId, { name: this.newStudent.name, age: ageNum }).then(() => {
        this.cancelEdit();
      });
    } else {
      this.auth.addStudent({ name: this.newStudent.name, age: ageNum }).then(() => {
        this.newStudent = { name: '', age: '' };
      });
    }
  }

  editStudent(student: any) {
    this.newStudent = {
      name: student.name || '',
      age: String(student.age || '')
    };
    this.editingId = student.id;
  }

  cancelEdit() {
    this.newStudent = { name: '', age: '' };
    this.editingId = null;
  }

  deleteStudent(id: string) {
    if (confirm('¿Seguro que deseas eliminar este estudiante?')) {
      this.auth.deleteStudent(id);
    }
  }

  logout() {
    this.auth.logout();
  }
}