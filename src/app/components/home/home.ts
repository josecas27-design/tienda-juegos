import { Component, OnInit } from '@angular/core';
import { GameService } from '../../services/game';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
addGame() {
throw new Error('Method not implemented.');
}

  games: any[] = [];

  // Control de formulario
  showForm = false;
  isEditing = false;
  editId = '';

  newGame = {
    nombre: '',
    genero: '',
    precio: 0,
    imagenUrl: ''
  };

  constructor(private gameService: GameService) {}

  ngOnInit() {
    this.loadGames();
  }

  loadGames() {
    this.gameService.getGames().subscribe(data => {
      this.games = data;
      console.log("Juegos:", data);
    });
  }

  // MOSTRAR / OCULTAR FORMULARIO
  toggleForm() {
    this.showForm = !this.showForm;

    if (!this.showForm) {
      this.resetForm();
    }
  }

  // AGREGAR O ACTUALIZAR
  saveGame() {
    if (this.isEditing) {
      this.gameService.updateGame(this.editId, this.newGame).subscribe(() => {
        this.loadGames();
        this.resetForm();
      });
    } else {
      this.gameService.addGame(this.newGame).subscribe(() => {
        this.loadGames();
        this.resetForm();
      });
    }
  }

  // EDITAR
  editGame(game: any) {
    this.newGame = { ...game };
    this.editId = game._id;
    this.isEditing = true;
    this.showForm = true;
  }

  // ELIMINAR CON CONFIRMACIÓN
  deleteGame(id: string) {
    const confirmacion = confirm("¿Seguro que quieres eliminar este juego?");
    
    if (confirmacion) {
      this.gameService.deleteGame(id).subscribe(() => {
        this.loadGames();
      });
    }
  }

  // RESET FORMULARIO
  resetForm() {
    this.newGame = {
      nombre: '',
      genero: '',
      precio: 0,
      imagenUrl: ''
    };
    this.isEditing = false;
    this.editId = '';
    this.showForm = false;
  }

}