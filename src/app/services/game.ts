import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  private games = [
    {
      _id: '1',
      nombre: 'FIFA 24',
      genero: 'Deportes',
      precio: 1200,
      imagenUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2195250/header.jpg'
    },
    {
      _id: '2',
      nombre: 'Call of Duty',
      genero: 'Shooter',
      precio: 1500,
      imagenUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2000950/header.jpg'
    },
    {
      _id: '3',
      nombre: 'Zelda',
      genero: 'Aventura',
      precio: 1300,
      imagenUrl: 'https://assets.nintendo.com/image/upload/f_auto,q_auto,w_960/ncom/en_US/games/switch/t/the-legend-of-zelda-breath-of-the-wild-switch/hero'
    },
    {
      _id: '4',
      nombre: 'Minecraft',
      genero: 'Sandbox',
      precio: 900,
      imagenUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1672970/header.jpg'
    }
  ];

  constructor() {}

  // OBTENER JUEGOS
  getGames(): Observable<any[]> {
    return of(this.games);
  }

  // AGREGAR
  addGame(game: any): Observable<any> {
    const newGame = {
      ...game,
      _id: Date.now().toString()
    };
    this.games.push(newGame);
    return of(newGame);
  }

  // ELIMINAR
  deleteGame(id: string): Observable<any> {
    this.games = this.games.filter(g => g._id !== id);
    return of(true);
  }

  // ACTUALIZAR
  updateGame(id: string, game: any): Observable<any> {
    const index = this.games.findIndex(g => g._id === id);
    if (index !== -1) {
      this.games[index] = { ...game, _id: id };
    }
    return of(true);
  }

}