import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestimoniosHome } from './testimonios-home';

describe('TestimoniosHome', () => {
  let component: TestimoniosHome;
  let fixture: ComponentFixture<TestimoniosHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestimoniosHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestimoniosHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
