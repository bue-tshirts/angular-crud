import {Component, inject} from '@angular/core';
import {HousingLocationComponent} from '../housing-location/housing-location';
import {HousingLocation} from '../housing-location';
import {HousingService} from '../housing.service';

@Component({
  selector: 'app-home',
  imports: [
    HousingLocationComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  housingLocationList: HousingLocation[] = [];
  housingService = inject(HousingService);
  filteredLocationList: HousingLocation[] = [];

  constructor() {
    this.housingService.getAllHousingLocations().then(housingLocations => {
      this.housingLocationList = housingLocations;
      this.filteredLocationList = housingLocations;
    })
  }

  filterResults(text: string) {
    if (!text) {
      this.filteredLocationList = this.housingLocationList;
    }
    this.filteredLocationList = this.housingLocationList.filter(
      housingLocation => housingLocation?.city.toLowerCase().includes(text.toLowerCase())
    );
  }
}
