import { AfterViewInit, Component } from '@angular/core';
import { Carousel } from 'flowbite';
import type {
  CarouselItem,
  CarouselOptions,
  CarouselInterface
} from 'flowbite';
import type { InstanceOptions } from 'flowbite';

@Component({
  selector: 'app-carousel-home',
  imports: [],
  templateUrl: './carousel-home.html',
  styleUrl: './carousel-home.scss'
})
export class CarouselHome implements AfterViewInit {
  ngAfterViewInit(): void {
    const carouselElement: HTMLElement | null = document.getElementById('animation-carousel');

    if (!carouselElement) return;

    // Items del carrusel
    const items: CarouselItem[] = [
      {
        position: 0,
        el: document.getElementById('img1') as HTMLElement
      },
      {
        position: 1,
        el: document.getElementById('img2') as HTMLElement
      }
    ];

    const options: CarouselOptions = {
      defaultPosition: 0,
      interval: 3000,
      // onNext: () => console.log('next slider item is shown'),
      // onPrev: () => console.log('previous slider item is shown'),
      // onChange: () => console.log('new slider item has been shown')
    };

    const instanceOptions: InstanceOptions = {
      id: 'animation-carousel',
      override: true
    };

    const carousel: CarouselInterface = new Carousel(carouselElement, items, options, instanceOptions);

    carousel.cycle();

    const $prevButton = document.querySelector('[data-carousel-prev]');
    const $nextButton = document.querySelector('[data-carousel-next]');

    $prevButton?.addEventListener('click', () => {
      carousel.prev();

      const active = document.querySelector('[data-carousel-item].active') as HTMLElement;
      const next = document.querySelector('[data-carousel-item]:not(.active)') as HTMLElement;

      active?.classList.add('to-left');
      next?.classList.add('to-left');

      setTimeout(() => {
        active?.classList.remove('to-left');
        next?.classList.remove('to-left');
      }, 700);
    });

    $nextButton?.addEventListener('click', () => {
      carousel.next();

      const active = document.querySelector('[data-carousel-item].active') as HTMLElement;
      const prev = document.querySelector('[data-carousel-item]:not(.active)') as HTMLElement;

      active?.classList.add('to-right');
      prev?.classList.add('to-right');

      setTimeout(() => {
        active?.classList.remove('to-right');
        prev?.classList.remove('to-right');
      }, 700);
    });
  }
}
