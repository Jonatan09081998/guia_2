import { Injectable, inject } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Firestore, collection, addDoc, collectionData, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private router = inject(Router);

  // Registro
  register(email: string, password: string) {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  // Login
  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  // Logout
  logout() {
    return signOut(this.auth).then(() => {
      this.router.navigate(['/login']);
    });
  }

  // CRUD: Estudiantes
  addStudent(student: any) {
    const studentsRef = collection(this.firestore, 'students');
    return addDoc(studentsRef, student);
  }

  getStudents(): Observable<any[]> {
    const studentsRef = collection(this.firestore, 'students');
    return collectionData(studentsRef, { idField: 'id' });
  }

  updateStudent(id: string, data: any) {
    const studentDoc = doc(this.firestore, `students/${id}`);
    return updateDoc(studentDoc, data);
  }

  deleteStudent(id: string) {
    const studentDoc = doc(this.firestore, `students/${id}`);
    return deleteDoc(studentDoc);
  }
}