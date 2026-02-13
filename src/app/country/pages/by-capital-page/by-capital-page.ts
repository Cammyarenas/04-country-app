import { Component, inject, signal, resource, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';

import { SearchInput } from "../../components/search-input/search-input";
import { CountryList } from "../../components/country-list/country-list";
import { Country1 } from '../../services/country';
import { firstValueFrom, of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})


export class ByCapitalPage {
  countryService = inject(Country1);

  activedRoute = inject(ActivatedRoute);
  //navegacion
  router = inject(Router);

  queryParam = this.activedRoute.snapshot.queryParamMap.get('query') ?? '';

  query = linkedSignal(() => this.queryParam);

 countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);

      this.router.navigate(['/country/by-capital'], {
        queryParams: {
          query: params.query,
        }
      })

      // ✅ igual que tu firstValueFrom(this.countryService.searchByCapital(...))
      // pero aquí regresamos el Observable directo
      return this.countryService.searchByCapital(params.query);
    },
  });
};



  // Este codigo fue antes de Angular 19
  // countryResource = resource({
  //   request: () => ({ query: this.query() }),
  //   loader: async({ request }) => {
  //     if ( !request.query ) return [];

  //     return await firstValueFrom(this.countryService.searchByCapital(request.query))
  //   }
  // })

  //Recurso para ahorrarnos todo lo comentado abajo. Reactive.
  // funcion que se define mandando un objeto de configuracion, el obj de conf
  //  tiene una request que es una funcion que nos permitepoder mandar la serie
  //  de argumentos que queremos que pase en la funcion loader, la func loader
  // realiza el trabajo asincrono. Cada que la senal cambia userID, automaticamente
  // dispara el loader con los valores que cambiaron.




//   isLoading = signal(false)
//   isError = signal<string | null>(null)
//   countries = signal<Country[]>([])


//   onSearch(query: string) {
//     if (this.isLoading()) return;

//     this.isLoading.set(true)
//     this.isError.set(null);

//     this.countryService.searchByCapital(query)
//       .subscribe({
//         next: ( countries )  => {
//           this.isLoading.set(false);
//           this.countries.set(countries);

//         },

// // Error al buscar algo que no existe
//         error: ( err ) => {
//           this.isLoading.set(false);
//           this.countries.set([]);
//           this.isError.set(err);
//         }
//       });
//   }

