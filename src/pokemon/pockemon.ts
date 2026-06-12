import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Ipockemon } from './ipockemon';
import {forkJoin} from 'rxjs';

@Component({
  selector: 'app-pockemon',
  imports: [],
  templateUrl: './pockemon.html',
  styleUrl: './pockemon.css',
  standalone: true,
})
export class Pockemon implements OnInit {
  private http = inject(HttpClient);
 pokemon_types:string[]=[];
  pokemon_count = 150;
  pockemons: Ipockemon[] = [];
  typeindex:string = '';

  colors = {
    fire: '#FDDFDF',
    grass: '#DEFDE0',
    electric: '#FCF7DE',
    water: '#DEF3FD',
    ground: '#f4e7da',
    rock: '#d5d5d4',
    fairy: '#fceaff',
    poison: '#98d7a5',
    bug: '#f8d5a3',
    dragon: '#97b3e6',
    psychic: '#eaeda1',
    flying: '#F5F5F5',
    fighting: '#E6E0D4',
    normal: '#F5F5F5',
  };
main_types=Object.keys(this.colors);
ngOnInit() {
    this.getpockemons();
  }
  getpockemons() {
    const requests=[];
    for (let i = 1; i <= this.pokemon_count; i++) {

       requests.push(this.http.get<Ipockemon>(`https://pokeapi.co/api/v2/pokemon/${i}`));
      }
    forkJoin(requests).subscribe((responses) => {
      this.pockemons = responses
      this.pockemons.map(pokemon => {
      const type=pokemon.types[0].type.name

      if(this.main_types.indexOf(type)>-1){
        pokemon.color=this.colors[type as keyof typeof this.colors]
      }
      })
        });
      }
    };



