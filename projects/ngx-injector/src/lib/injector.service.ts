import { DOCUMENT } from '@angular/common';
import { ApplicationRef, createComponent, EnvironmentInjector, Injectable, Injector, Type } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class InjectorService {
  constructor(
    private applicationRef: ApplicationRef,
    private environmentInjector: EnvironmentInjector,
    private injector: Injector,
  ) {}

  public injectComponent(component: Type<any>, params = {}): void {
    const componentRef = createComponent(component, {
      environmentInjector: this.environmentInjector,
      elementInjector: this.injector,
    });
    const element = componentRef.location.nativeElement as HTMLElement;
    try {
      // Preserve direct property assignment (including non-input properties and setters).
      // setInput would change input aliases, transforms and ngOnChanges semantics.
      Object.assign(componentRef.instance, params);
      this.applicationRef.attachView(componentRef.hostView);
      componentRef.onDestroy(() => element.remove());
      this.injector.get(DOCUMENT).body.appendChild(element);
      componentRef.changeDetectorRef.markForCheck();
    } catch (error) {
      componentRef.destroy();
      element.remove();
      throw error;
    }
  }
}
