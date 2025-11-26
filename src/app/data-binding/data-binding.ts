import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding',
  imports: [],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {

studentName = "Yuan Carlo M. Chin";
score = 95;

imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe2vPAJXw5DN7yMsEyavUuSV8nmDvI_ilcny5pawTJsNjBXoKWAkn8Oq5YiOiJyGpEtvk&usqp=CAU";
isDisabled = true;

colSpanValue = 3;

isPassing = true;

boxColor = "purple";
boxSize = "150px";

}
