import { AfterViewInit, Component } from '@angular/core';
import { Accordion } from "flowbite";
import type { AccordionOptions, AccordionItem, AccordionInterface } from "flowbite";
import type { InstanceOptions } from 'flowbite';

@Component({
  selector: 'app-accordion-home',
  imports: [],
  templateUrl: './accordion-home.html',
  styles: ``
})
export class AccordionHome implements AfterViewInit {

  ngAfterViewInit(): void {
    const accordionElement = document.querySelector('#accordion-color') as HTMLElement;

    if (!accordionElement) {
      return;
    }

    const accordionItems: AccordionItem[] = [
      {
        id: 'accordion-color-heading-1',
        triggerEl: document.querySelector('#accordion-color-heading-1') as HTMLElement,
        targetEl: document.querySelector('#accordion-color-body-1') as HTMLElement,
        active: true
      },
      {
        id: 'accordion-color-heading-2',
        triggerEl: document.querySelector('#accordion-color-heading-2') as HTMLElement,
        targetEl: document.querySelector('#accordion-color-body-2') as HTMLElement,
        active: false
      },
      {
        id: 'accordion-color-heading-3',
        triggerEl: document.querySelector('#accordion-color-heading-3') as HTMLElement,
        targetEl: document.querySelector('#accordion-color-body-3') as HTMLElement,
        active: false
      }
    ];

    const options: AccordionOptions = {
      alwaysOpen: true,
      activeClasses: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white',
      inactiveClasses: 'text-gray-500 dark:text-gray-400',
      onOpen: (item) => {
        console.log('accordion item has been shown');
        console.log(item);
      },
      onClose: (item) => {
        console.log('accordion item has been hidden');
        console.log(item);
      },
      onToggle: (item) => {
        console.log('accordion item has been toggled');
        console.log(item);
      },
    };

    const instanceOptions: InstanceOptions = {
      id: 'accordion-color',
      override: true
    };

    const accordion: AccordionInterface = new Accordion(accordionElement, accordionItems);

    accordion.open('accordion-example-heading-2');

  }
}
