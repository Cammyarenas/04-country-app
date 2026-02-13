import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';
import { timeout } from 'rxjs';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {

  placeholder = input('Buscar');
  value = output<string>();
  initialValue = input<string>();
  //linked signal buscar inicializar senal con algun tipo de proceso
  //cuando es una senal que debe de ser incializada, usar linkedsignal
  inputValue = linkedSignal<string>(() => this.initialValue() ?? '');
  debounceTime = input(1000);


//funcion oncleanup buscar info. cada vez que cambia el efecto, nosotros volvemos a disparar el cleanup
//mientras yo escriba no se emite nada, cuando dejo se escribir se emite
// gracias a esto, no tienes que presionar enter para que haga la busqueda :)
  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue(); //IMPORTANTE

    const timeout = setTimeout(() => {
      this.value.emit(value); // esto no resuelve el problema del debounce, hace que todo se relantice por 500 ms y siempre van a estar saliendo
    }, this.debounceTime());
    onCleanup(()=> {
      clearTimeout(timeout);
    });
  })

 }
