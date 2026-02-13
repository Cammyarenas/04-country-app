import { Component, inject, linkedSignal, signal } from '@angular/core';
import { CountryList } from "../../components/country-list/country-list";
import { Region } from '../../interfaces/region.type';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { Country1 } from '../../services/country';
import { ActivatedRoute, Router } from '@angular/router';

//objeto con las regiones permitidas/validas
function validateQueryParam( queryParam: string ): Region {
  queryParam = queryParam.toLowerCase();
  const validRegions: Record<string, Region> = {
    'africa': 'Africa',
    'americas': 'Americas',
    'asia': 'Asia',
    'europe': 'Europe',
    'oceania': 'Oceania',
    'antarctic': 'Antarctic',
  };

  return validRegions[queryParam] ?? 'Americas';
}

@Component({
  selector: 'app-by-region-page',
  imports: [CountryList],
  templateUrl: './by-region-page.html',

})
export class ByRegionPage {
  countryService = inject(Country1)

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  activedRoute = inject(ActivatedRoute);
  router = inject(Router);
  // Validar query params
  queryParam = this.activedRoute.snapshot.queryParamMap.get('region') ?? '';

  selectedRegion = linkedSignal<Region>(()=>  validateQueryParam(this.queryParam));

  countryResource = rxResource({
    params: () => ({ region: this.selectedRegion() }),
    stream: ({ params }) => {

      if (!params.region) return of([]); // ✅ igual que tu return []

      this.router.navigate(['/country/by-region'], {
        queryParams: {
          region: params.region,
        },
      });
      return this.countryService.searchByRegion(params.region);
    }
  });
}

