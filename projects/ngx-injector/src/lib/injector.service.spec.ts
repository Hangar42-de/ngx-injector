import { ApplicationRef, Component, inject, Input, InjectionToken, OnChanges, OnInit } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { InjectorService } from './injector.service';
import { NgxInjectorModule } from './injector.module';

const TOKEN = new InjectionToken<string>('fixture');

@Component({ selector: 'injector-fixture', template: '{{value}}/{{plain}}/{{dependency}}/{{initial}}' })
class FixtureComponent implements OnInit, OnChanges {
  static changes = 0;
  @Input() value = 'default';
  plain = 'plain';
  dependency = inject(TOKEN);
  initial = '';
  ngOnInit() { this.initial = this.value; }
  ngOnChanges() { FixtureComponent.changes++; }
}

describe('InjectorService compatibility', () => {
  beforeEach(() => {
    FixtureComponent.changes = 0;
    TestBed.configureTestingModule({
      imports: [NgxInjectorModule],
      providers: [{ provide: TOKEN, useValue: 'injected' }],
    });
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    document.querySelectorAll('injector-fixture').forEach(element => element.remove());
  });
  it('sets inputs and ordinary properties before init, without ngOnChanges, and returns void', () => {
    const service = TestBed.inject(InjectorService);
    const app = TestBed.inject(ApplicationRef);
    expect(service.injectComponent(FixtureComponent, { value: 'passed', plain: 'text' })).toBeUndefined();
    app.tick();
    expect(document.body.querySelector('injector-fixture')?.textContent).toBe('passed/text/injected/passed');
    expect(FixtureComponent.changes).toBe(0);
  });
  it('supports empty params and multiple separate views', () => {
    const service = TestBed.inject(InjectorService);
    const app = TestBed.inject(ApplicationRef);
    service.injectComponent(FixtureComponent);
    service.injectComponent(FixtureComponent, { value: 'other' });
    app.tick();
    expect(Array.from(document.body.querySelectorAll('injector-fixture')).map(element => element.textContent))
      .toEqual(['default/plain/injected/default','other/plain/injected/other']);
  });
  it('removes its body element when application views are destroyed', () => {
    const service = TestBed.inject(InjectorService);
    service.injectComponent(FixtureComponent);
    TestBed.resetTestingModule();
    expect(document.body.querySelector('injector-fixture')).toBeNull();
  });
});
