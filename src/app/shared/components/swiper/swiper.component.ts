import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  NgZone,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import Swiper from 'swiper';
import { Autoplay, Keyboard, Navigation, Pagination } from 'swiper/modules';
import { SwiperOptions } from 'swiper/types';

@Component({
  standalone: false,
  selector: 'swiper',
  templateUrl: './swiper.component.html',
  styleUrls: ['./swiper.component.scss'],
})
export class SwiperComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() config: SwiperOptions;
  @Input() index: number;
  @Output() indexChange = new EventEmitter<number>();
  @Output() init = new EventEmitter<void>();

  @ViewChild('container') container: ElementRef<HTMLElement>;
  @ViewChild('wrapper') wrapper: ElementRef<HTMLElement>;

  swiper: Swiper;

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    this.markSlides();

    const options: SwiperOptions = {
      ...(this.config || {}),
      modules: [Navigation, Pagination, Autoplay, Keyboard],
      initialSlide: this.index || 0,
    };

    this.zone.runOutsideAngular(() => {
      this.swiper = new Swiper(this.container.nativeElement, options);
      this.swiper.on('slideChange', () => {
        const realIndex = this.swiper.realIndex;
        this.zone.run(() => this.indexChange.emit(realIndex));
      });
    });

    setTimeout(() => this.swiper?.update());
    this.init.emit();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.swiper || !changes['index'] || changes['index'].currentValue == null) {
      return;
    }

    const nextIndex = changes['index'].currentValue as number;
    if (nextIndex !== this.swiper.realIndex) {
      this.swiper.slideTo(nextIndex);
    }
  }

  ngOnDestroy(): void {
    this.swiper?.destroy(true, false);
  }

  stopAutoplay(): void {
    this.swiper?.autoplay?.stop();
  }

  startAutoplay(): void {
    this.swiper?.autoplay?.start();
  }

  private markSlides(): void {
    const children = Array.from(this.wrapper.nativeElement.children);
    children.forEach((child) => child.classList.add('swiper-slide'));
  }
}
