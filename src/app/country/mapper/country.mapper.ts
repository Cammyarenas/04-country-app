import { Observable } from "rxjs";
import type { RESTCountry } from "../interfaces/rest-countries.interfaces";
import type { Country } from "../interfaces/country.interface";
import { Translation } from '../interfaces/rest-countries.interfaces';

export class CountryMapper {

  static mapRestCountryToCountry ( restCountry: RESTCountry ): Country {
    return{
      capital: restCountry.capital?.join(','),
      cca2: restCountry.cca2,
      flag: restCountry.flag,
      flagSvg: restCountry.flags.svg,
      name: restCountry.translations['spa'].common ?? 'No Spanish Name',
      population: restCountry.population,
      region: restCountry.region,
      subRegion: restCountry.subregion,
    };
  }

  static mapRestCountryArrayToCountryArray ( restCountries: RESTCountry[] ): Country [] {
    return restCountries.map( this.mapRestCountryToCountry );
  }

}
