import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { App, ConsumerInjected } from './app';
describe('real npm tarball consumer', () => {
  it('creates a dynamic component with original method/property semantics', async () => {
    await TestBed.configureTestingModule({imports: [App]}).compileComponents();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button').click();
    TestBed.inject(ApplicationRef).tick();
    expect(document.body.querySelector('consumer-injected')?.textContent).toBe('actual/payload/actual');
    expect(ConsumerInjected.changes).toBe(0);
  });
});
