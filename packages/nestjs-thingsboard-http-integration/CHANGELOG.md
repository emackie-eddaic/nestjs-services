# Changelog

## [4.0.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v3.2.0...nestjs-thingsboard-http-integration-v4.0.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* **nestjs-cacheable:** clear the DNS fallback timer and remove the lookup wrapper ([#186](https://github.com/emackie-eddaic/nestjs-services/issues/186))

### Bug Fixes

* **nestjs-cacheable:** clear the DNS fallback timer and remove the lookup wrapper ([#186](https://github.com/emackie-eddaic/nestjs-services/issues/186)) ([9c31558](https://github.com/emackie-eddaic/nestjs-services/commit/9c3155878271bc7e2c833bb311be3cc67b33f229))
* **nestjs-cacheable:** declare the public module, service, and types ([9c31558](https://github.com/emackie-eddaic/nestjs-services/commit/9c3155878271bc7e2c833bb311be3cc67b33f229))
* **nestjs-thingsboard-http-integration:** use the bound CacheableLookup ([9c31558](https://github.com/emackie-eddaic/nestjs-services/commit/9c3155878271bc7e2c833bb311be3cc67b33f229))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @eddaic/nestjs-cacheable bumped from ^7.2.0 to ^8.0.0

## [3.2.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v3.1.0...nestjs-thingsboard-http-integration-v3.2.0) (2026-11-27)


### Features

* **nestjs-google-places:** add configurable official Places client with ([4c86b40](https://github.com/emackie-eddaic/nestjs-services/commit/4c86b40d4a178875271d7e9a148f6b96315f0024))
* **nestjs-google-places:** add official Places client wrapper ([#175](https://github.com/emackie-eddaic/nestjs-services/issues/175)) ([4c86b40](https://github.com/emackie-eddaic/nestjs-services/commit/4c86b40d4a178875271d7e9a148f6b96315f0024))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @eddaic/nestjs-cacheable bumped from ^7.1.0 to ^7.2.0

## [3.1.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v3.0.0...nestjs-thingsboard-http-integration-v3.1.0) (2026-10-22)


### Features

* support NestJS 12 with explicit CommonJS packaging and ESM consumer checks ([#161](https://github.com/emackie-eddaic/nestjs-services/issues/161)) ([88dba7a](https://github.com/emackie-eddaic/nestjs-services/commit/88dba7ad29768ed70642510e7b9b4030b91ff8d9))


### Bug Fixes

* improve npm package discoverability and documentation ([15ffa18](https://github.com/emackie-eddaic/nestjs-services/commit/15ffa189fd1f76438a4c5c08c84275c3505bd3ca))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @eddaic/nestjs-cacheable bumped from ^7.0.0 to ^7.1.0

## [3.0.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.7.2...nestjs-thingsboard-http-integration-v3.0.0) (2026-10-22)


### ⚠ BREAKING CHANGES

* **nestjs-decorators:** remove GetIp decorator
* **nestjs-decorators:** reject invalid and unsafe integer conversions

### Features

* **nestjs-decorators:** remove GetIp decorator ([6fe4057](https://github.com/emackie-eddaic/nestjs-services/commit/6fe405766b0b5647ca94148b60c650e3f25ad54a))


### Bug Fixes

* **build:** compile Cacheable before ThingsBoard ([6fe4057](https://github.com/emackie-eddaic/nestjs-services/commit/6fe405766b0b5647ca94148b60c650e3f25ad54a))
* **deps:** patch vulnerable transitive dependencies ([6fe4057](https://github.com/emackie-eddaic/nestjs-services/commit/6fe405766b0b5647ca94148b60c650e3f25ad54a))
* **deps:** patch vulnerable transitive dependencies ([#159](https://github.com/emackie-eddaic/nestjs-services/issues/159)) ([6fe4057](https://github.com/emackie-eddaic/nestjs-services/commit/6fe405766b0b5647ca94148b60c650e3f25ad54a))
* **nestjs-decorators:** reject invalid and unsafe integer conversions ([6fe4057](https://github.com/emackie-eddaic/nestjs-services/commit/6fe405766b0b5647ca94148b60c650e3f25ad54a))
* **packaging:** include licenses and verify package artifacts ([6fe4057](https://github.com/emackie-eddaic/nestjs-services/commit/6fe405766b0b5647ca94148b60c650e3f25ad54a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @eddaic/nestjs-cacheable bumped from ^6.5.0 to ^7.0.0

## [2.7.2](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.7.1...nestjs-thingsboard-http-integration-v2.7.2) (2026-09-01)


### Bug Fixes

* **build:** trigger build ([7f35d2e](https://github.com/emackie-eddaic/nestjs-services/commit/7f35d2e8635df9d25c60304646fee01e0120e108))

## [2.7.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.7.0...nestjs-thingsboard-http-integration-v2.7.1) (2026-09-01)


### Bug Fixes

* **deps:** support NestJS 12 across all package ([1184397](https://github.com/emackie-eddaic/nestjs-services/commit/11843975bdf5c219e760ce45bad8da0085926cab))
* **deps:** switch to nodenext module resolution ([1184397](https://github.com/emackie-eddaic/nestjs-services/commit/11843975bdf5c219e760ce45bad8da0085926cab))

## [2.7.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.6.2...nestjs-thingsboard-http-integration-v2.7.0) (2026-04-07)


### Features

* **deps:** bump `@nestjs/common` ([e9eec32](https://github.com/emackie-eddaic/nestjs-services/commit/e9eec32995c713c5ae55ed4e3c019069b5d0e05d))

## [2.6.2](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.6.1...nestjs-thingsboard-http-integration-v2.6.2) (2026-01-26)


### Bug Fixes

* generate build ([89adb36](https://github.com/emackie-eddaic/nestjs-services/commit/89adb36443c349119a06de64db12f82d91c2c9fb))

## [2.6.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.6.0...nestjs-thingsboard-http-integration-v2.6.1) (2026-01-26)


### Bug Fixes

* generate build ([b475b4d](https://github.com/emackie-eddaic/nestjs-services/commit/b475b4dcb50ba2dda4e99b26f59a25e34915d027))

## [2.6.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.5.0...nestjs-thingsboard-http-integration-v2.6.0) (2026-01-22)


### Features

* **deps:** bump `@nestjs/common` to `11.1.12` ([#119](https://github.com/emackie-eddaic/nestjs-services/issues/119)) ([a8b269b](https://github.com/emackie-eddaic/nestjs-services/commit/a8b269b698a45f5bb4cad76d9406f6b79ae6b59f))
* **deps:** bump `@nestjs/swagger` to `11.2.5` ([a8b269b](https://github.com/emackie-eddaic/nestjs-services/commit/a8b269b698a45f5bb4cad76d9406f6b79ae6b59f))

## [2.5.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.4.0...nestjs-thingsboard-http-integration-v2.5.0) (2025-12-05)


### Features

* **deps:** resolve vulnerabilities ([#114](https://github.com/emackie-eddaic/nestjs-services/issues/114)) ([9294a07](https://github.com/emackie-eddaic/nestjs-services/commit/9294a076793c2e5107b5a8d98e93acf334cccb10))

## [2.4.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.3.0...nestjs-thingsboard-http-integration-v2.4.0) (2025-10-14)


### Features

* **deps:** bump packages ([6664bbc](https://github.com/emackie-eddaic/nestjs-services/commit/6664bbc9ca90e6b4934859b6094d60b57cfbdf8e))

## [2.3.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.2.1...nestjs-thingsboard-http-integration-v2.3.0) (2025-07-01)


### Features

* **deps:** bump the nestjs group with 2 updates ([#79](https://github.com/emackie-eddaic/nestjs-services/issues/79)) ([d119eed](https://github.com/emackie-eddaic/nestjs-services/commit/d119eeddc2bde9d64f70d3b2e59fae1387499227))

## [2.2.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.2.0...nestjs-thingsboard-http-integration-v2.2.1) (2025-03-28)


### Bug Fixes

* run build ([88c8c97](https://github.com/emackie-eddaic/nestjs-services/commit/88c8c97cff5deec54acd0151696cec02df8aa94c))

## [2.2.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.1.0...nestjs-thingsboard-http-integration-v2.2.0) (2025-03-28)


### Features

* **deps:** bump `@nestjs/common` ([07ed45c](https://github.com/emackie-eddaic/nestjs-services/commit/07ed45c046d770f892e24ec99d85ba53b802b3b3))

## [2.1.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v2.0.0...nestjs-thingsboard-http-integration-v2.1.0) (2025-03-04)


### Features

* **deps:** bump `@eddaic/nestjs-cacheable` to `*` ([856609e](https://github.com/emackie-eddaic/nestjs-services/commit/856609e91752804bcfaa5593d8bcc62873042c40))

## [2.0.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v1.5.0...nestjs-thingsboard-http-integration-v2.0.0) (2025-03-02)


### ⚠ BREAKING CHANGES

* **deps:** update `nestjs` to `v11`
* **deps:** update to `node` to `v22` ([#35](https://github.com/emackie-eddaic/nestjs-services/issues/35))

### Features

* **deps:** bump `@maxmind/geoip2-node` to `6.0.0` ([d563a46](https://github.com/emackie-eddaic/nestjs-services/commit/d563a460dd993a612572a8eb585619a1ff8f95d0))
* **deps:** update `nestjs` to `v11` ([d563a46](https://github.com/emackie-eddaic/nestjs-services/commit/d563a460dd993a612572a8eb585619a1ff8f95d0))
* **deps:** update to `node` to `v22` ([#35](https://github.com/emackie-eddaic/nestjs-services/issues/35)) ([d563a46](https://github.com/emackie-eddaic/nestjs-services/commit/d563a460dd993a612572a8eb585619a1ff8f95d0))

## [1.5.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v1.4.0...nestjs-thingsboard-http-integration-v1.5.0) (2025-03-02)


### Features

* **deps:** bump rxjs from 7.8.1 to 7.8.2 ([#32](https://github.com/emackie-eddaic/nestjs-services/issues/32)) ([09a693a](https://github.com/emackie-eddaic/nestjs-services/commit/09a693a475dfc7e9e78785c21753fa6fc49aea95))

## [1.4.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v1.3.0...nestjs-thingsboard-http-integration-v1.4.0) (2025-02-01)


### Features

* **deps:** bump @eddaic/nestjs-cacheable ([#26](https://github.com/emackie-eddaic/nestjs-services/issues/26)) ([6322260](https://github.com/emackie-eddaic/nestjs-services/commit/63222604f83f0ee575e8346c33caa52044ac290f))

## [1.3.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v1.2.0...nestjs-thingsboard-http-integration-v1.3.0) (2025-01-17)


### Features

* improve local package detection ([3cf74fa](https://github.com/emackie-eddaic/nestjs-services/commit/3cf74faa763082c01a7e711dff0d7b3e499f97c1))

## [1.2.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v1.1.0...nestjs-thingsboard-http-integration-v1.2.0) (2025-01-17)


### Features

* **nestjs-thingsboard-http-integration:** fix package ([9ac999c](https://github.com/emackie-eddaic/nestjs-services/commit/9ac999c099aabe48262e4b5cbeaa4cc01a2d8385))

## [1.1.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-thingsboard-http-integration-v1.0.0...nestjs-thingsboard-http-integration-v1.1.0) (2025-01-17)


### Features

* empty commit ([b2658cb](https://github.com/emackie-eddaic/nestjs-services/commit/b2658cb3941a869348c8b4fe2ea993e88cc8173f))
* empty commit ([2739fbd](https://github.com/emackie-eddaic/nestjs-services/commit/2739fbde3746c990387abd957f60a71de9555073))
* **nestjs-thingsboard-http-integration:** add `@eddaic/nestjs-thingsboard-http-integration` package ([#18](https://github.com/emackie-eddaic/nestjs-services/issues/18)) ([4fc1295](https://github.com/emackie-eddaic/nestjs-services/commit/4fc1295177003f9fc7815a3b0171a6791397b499))


### Bug Fixes

* empty commit ([e576c72](https://github.com/emackie-eddaic/nestjs-services/commit/e576c72d5482863367414eb941b76ab4e9019dff))
* use npm install when installing release packages ([cb58337](https://github.com/emackie-eddaic/nestjs-services/commit/cb583372da5e92753761244381ed8ccd0979c2ef))
