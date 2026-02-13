import { String, Url } from './../../../../node_modules/lightningcss/node/ast.d';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interfaces';
import { CountryMapper } from '../mapper/country.mapper';
import { catchError, delay, map, Observable, of, tap, throwError, } from 'rxjs';
import { Country } from '../interfaces/country.interface';
import { Region } from '../interfaces/region.type';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class Country1 {
  //robusto y escalable
  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>(); // inmediatamente es un obj vacio, pero un obj no tiene metodos, el mapa es mas poderoso
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<Region, Country[]>();



  //Map otro tipo de objeto igual que set. MAPAS VS SET Gist.
// Map : almacenar pares de valores.
// Sets : valores unicos.

// Busqueda por Capital
  searchByCapital ( query: string ) {
    query = query.toLowerCase();
//seccion 11
    if ( this.queryCacheCapital.has(query) ) {
      return of( this.queryCacheCapital.get(query) ?? [] );
    }

    console.log(`Llegando al servidor por ${query}`);

    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${ query }`)
    .pipe(map(resp=> CountryMapper.mapRestCountryArrayToCountryArray(resp)),
    //seccion 11
    tap( countries => this.queryCacheCapital.set(query, countries)),
    // Error al buscar al que no existe
    catchError(error => {
      console.log('Error fetching', error);

      return throwError(() => new Error(`No se pudieron obtener paises con ese query ${ query }`))
    })
  );
}

// Busqueda por Pais
  searchByCountry ( query: string ) {
    const url = `${API_URL}/name/${query}`;
    query = query.toLowerCase();

    if ( this.queryCacheCountry.has(query) ) {
      return of( this.queryCacheCountry.get(query) ?? []);
    }

    console.log(`Llegando al servidor por ${query}`);

    return this.http.get<RESTCountry[]>(url)
    .pipe(map(resp=> CountryMapper.mapRestCountryArrayToCountryArray(resp)),
    tap( countries => this.queryCacheCountry.set(query, countries)),
    delay(2000),
    // Error al buscar al que no existe
    catchError(error => {
      console.log('Error fetching', error);

      return throwError(() => new Error(`No se pudieron obtener paises con ese query ${ query }`))
    })
  );
}

// Busqueda por Region
  searchByRegion ( region: Region ) {
    const url = `${API_URL}/region/${region}`;

    if ( this.queryCacheRegion.has(region) ) {
      return of( this.queryCacheRegion.get(region) ?? []);
    }

    return this.http.get<RESTCountry[]>(url)
    .pipe(map(resp=> CountryMapper.mapRestCountryArrayToCountryArray(resp)),
    tap( countries => this.queryCacheRegion.set(region, countries)),
    // Error al buscar al que no existe
    catchError(error => {
      console.log('Error fetching', error);

      return throwError(() => new Error(`No se pudieron obtener paises con ese query ${ region }`))
    })
  );
}

//Busqueda al hacer /alpha/MEX, etc.
  searchCountryByAlphaCode ( code: string ) {
    const url = `${API_URL}/alpha/${code}`;
    return this.http.get<RESTCountry[]>(url)
    .pipe(map(resp=> CountryMapper.mapRestCountryArrayToCountryArray(resp)),
    map( countries => countries.at(0) ),

    // Error al buscar al que no existe
    catchError(error => {
      console.log('Error fetching', error);

      return throwError(() => new Error(`No se pudieron obtener paises con ese codigo ${ code }`))
    })
  );
}


  }

