# ngxInjector

ngxInjector is a simple and lightweight Angular module build to dynamically injecting components into the DOM.

## Installation

##### Install via [NPM](http://www.npmjs.org):
  ```bash
  npm install @hangar42/ngx-injector
  ```
  or manually [download](https://github.com/Hangar42-de/ngx-injector/archive/master.zip) it.

## Usage

##### 1. Include NgxInjectorModule as a dependency in your desired module:
  ```javascript
  import {NgxInjectorModule} from '@hangar42/ngx-injector';
  ...
  imports: [
    NgxInjectorModule,
    ...
   ]
  ```

##### 2. Use The InjectorService
 ```javascript
  import {InjectorService} from '@hangar42/ngx-injector';
  import {SomeComponent} from '../some.component';
  ...

  constructor(private injectorService: InjectorService){}
  
  public someFunction(){
    const params = {
      ... properties you want to inject in the component
    }
    this.injectorService.injectComponent(SomeComponent, params);
  }
  ```

## Development

* Clone the repo or [download](https://github.com/Hangar42-de/ngx-injector/archive/master.zip) it
* Use supported Angular 22 tooling (Node.js 24.15+ within the 24.x line, npm 11).
* Install dependencies: `npm ci --ignore-scripts`.
* Build the library: `npm run build -- ngx-injector`.
* Start the demo: `npm start`.
* Run tests: `npm test -- --watch=false`.
* Test a fresh consumer installing the actual tarball: `bash scripts/test-packed-consumer.sh`.

Angular 22 migration candidate: this is a breaking Angular peer-dependency
upgrade, staged as 1.0.0-beta.0. The NgxInjectorModule and InjectorService names,
`injectComponent(component, params?)` return value (void), direct property
assignment and insertion into the document body are preserved. Direct assignment
intentionally does not invoke Angular input transformation or ngOnChanges.
The application owns the attached views; application destruction removes their
elements. The old Angular 8 development dependencies are replaced, not overridden.
The constructor now uses modern Angular DI, not the removed ComponentFactoryResolver;
manual construction must be migrated to injection through Angular. Signal inputs
are not assigned via this legacy plain-property API.
The public npm release remains unchanged until migration review.

## License

GPLv3 [Link](https://github.com/Hangar42-de/ngx-injector/blob/master/LICENSE/)

## Maintainers

- [Hangar 42](https://hangar42.de)
- [Dennis Rösner](https://rösner.de)

## npm releases

Develop and review changes on `dev`, then merge into `master`. A push
to `master` builds and checks the library; it publishes only a new stable version
of `@hangar42/ngx-injector` newer than the current npm `latest`. For a release, bump
`projects/ngx-injector/package.json` before merging. Changes to the demo or release
workflow alone do not require a version bump.

One-time setup: in the npm settings for `@hangar42/ngx-injector`, add a GitHub
Actions Trusted Publisher with organization `Hangar42-de`, repository
`ngx-injector` and workflow filename `publish.yml`. Leave Environment blank.
Enable direct `npm publish` if npm asks which commands to allow. The workflow
uses GitHub-hosted runners and OIDC; do not add an npm access token.
