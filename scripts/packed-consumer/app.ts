import { Component, inject, Input, OnChanges, OnInit } from '@angular/core';
import { InjectorService, NgxInjectorModule } from '@hangar42/ngx-injector';

@Component({ selector: 'consumer-injected', template: '{{value}}/{{ordinary}}/{{initialized}}' })
export class ConsumerInjected implements OnInit, OnChanges {
  static changes = 0;
  @Input() value = 'default';
  ordinary = 'ordinary';
  initialized = '';
  ngOnInit() { this.initialized = this.value; }
  ngOnChanges() { ConsumerInjected.changes++; }
}

@Component({ selector: 'app-root', imports: [NgxInjectorModule], template: '<button (click)="show()">Inject</button>' })
export class App {
  private service = inject(InjectorService);
  show() { return this.service.injectComponent(ConsumerInjected, {value: 'actual', ordinary: 'payload'}); }
}
