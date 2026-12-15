# ngxInjector

ngxInjector is a simple and lightweight Angular module build to dynamically injecting components into the DOM.

## Installation

##### Install via [NPM](http://www.npmjs.org):
  ```bash
  npm install @hangar42/ngx-injector
  ```
  or manually [download](https://github.com/Hangar42-de/ngx-injector/archive/master.zip) it.

## Usage

##### 1. Include InjectorModule as a dependency in your desired module:
  ```javascript
  import {InjectorModule} from 'ngx-injector';
  ...
  imports: [
    InjectorModule,
    ...
   ]
  ```

##### 2. Use The InjectorService
 ```javascript
  import {InjectorService} from 'ngx-injector';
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

* Clone the repo or [download](https://github.com/Hangar42-de/ngx-injectorf/archive/master.zip) it
* Use Node.js 24 and npm 11. Install dependencies with `npm ci --ignore-scripts`.
* Build the library: `npm run build -- ngx-injector`.
* Start the Angular 8 demo: `NODE_OPTIONS=--openssl-legacy-provider npm start`.

Development tooling uses the patched tar 8 series and no longer targets old Node
versions. The published library and Angular peer requirements are unchanged.
Legacy Angular CLI package-management commands such as `ng add` and `ng update`
are not part of this workspace’s supported build/release flow.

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
