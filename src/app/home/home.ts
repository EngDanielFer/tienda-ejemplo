import { AfterViewInit, Component } from '@angular/core';

import { CarouselHome } from "./ui/carousel-home/carousel-home";
import { AccordionHome } from './ui/accordion-home/accordion-home';
import { JumbotronHome } from './ui/jumbotron-home/jumbotron-home';
import { TestimoniosHome } from './ui/testimonios-home/testimonios-home';

@Component({
  selector: 'app-home',
  imports: [CarouselHome, AccordionHome, JumbotronHome , TestimoniosHome],
  templateUrl: './home.html',
  styles: ``
})
export default class Home {


}
