# Changelog

## [8.0.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v7.2.0...nestjs-cacheable-v8.0.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* **nestjs-cacheable:** clear the DNS fallback timer and remove the lookup wrapper ([#186](https://github.com/emackie-eddaic/nestjs-services/issues/186))

### Bug Fixes

* **nestjs-cacheable:** clear the DNS fallback timer and remove the lookup wrapper ([#186](https://github.com/emackie-eddaic/nestjs-services/issues/186)) ([9c31558](https://github.com/emackie-eddaic/nestjs-services/commit/9c3155878271bc7e2c833bb311be3cc67b33f229))
* **nestjs-cacheable:** declare the public module, service, and types ([9c31558](https://github.com/emackie-eddaic/nestjs-services/commit/9c3155878271bc7e2c833bb311be3cc67b33f229))
* **nestjs-thingsboard-http-integration:** use the bound CacheableLookup ([9c31558](https://github.com/emackie-eddaic/nestjs-services/commit/9c3155878271bc7e2c833bb311be3cc67b33f229))

## [7.2.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v7.1.0...nestjs-cacheable-v7.2.0) (2026-11-27)


### Features

* **nestjs-google-places:** add configurable official Places client with ([4c86b40](https://github.com/emackie-eddaic/nestjs-services/commit/4c86b40d4a178875271d7e9a148f6b96315f0024))
* **nestjs-google-places:** add official Places client wrapper ([#175](https://github.com/emackie-eddaic/nestjs-services/issues/175)) ([4c86b40](https://github.com/emackie-eddaic/nestjs-services/commit/4c86b40d4a178875271d7e9a148f6b96315f0024))

## [7.1.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v7.0.0...nestjs-cacheable-v7.1.0) (2026-10-22)


### Features

* support NestJS 12 with explicit CommonJS packaging and ESM consumer checks ([#161](https://github.com/emackie-eddaic/nestjs-services/issues/161)) ([88dba7a](https://github.com/emackie-eddaic/nestjs-services/commit/88dba7ad29768ed70642510e7b9b4030b91ff8d9))


### Bug Fixes

* improve npm package discoverability and documentation ([15ffa18](https://github.com/emackie-eddaic/nestjs-services/commit/15ffa189fd1f76438a4c5c08c84275c3505bd3ca))

## [7.0.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.5.2...nestjs-cacheable-v7.0.0) (2026-10-22)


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

## [6.5.2](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.5.1...nestjs-cacheable-v6.5.2) (2026-09-01)


### Bug Fixes

* **build:** trigger build ([7f35d2e](https://github.com/emackie-eddaic/nestjs-services/commit/7f35d2e8635df9d25c60304646fee01e0120e108))

## [6.5.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.5.0...nestjs-cacheable-v6.5.1) (2026-09-01)


### Bug Fixes

* **deps:** support NestJS 12 across all package ([1184397](https://github.com/emackie-eddaic/nestjs-services/commit/11843975bdf5c219e760ce45bad8da0085926cab))
* **deps:** switch to nodenext module resolution ([1184397](https://github.com/emackie-eddaic/nestjs-services/commit/11843975bdf5c219e760ce45bad8da0085926cab))

## [6.5.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.4.2...nestjs-cacheable-v6.5.0) (2026-04-07)


### Features

* **deps:** bump `@nestjs/common` ([e9eec32](https://github.com/emackie-eddaic/nestjs-services/commit/e9eec32995c713c5ae55ed4e3c019069b5d0e05d))

## [6.4.2](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.4.1...nestjs-cacheable-v6.4.2) (2026-01-26)


### Bug Fixes

* generate build ([89adb36](https://github.com/emackie-eddaic/nestjs-services/commit/89adb36443c349119a06de64db12f82d91c2c9fb))

## [6.4.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.4.0...nestjs-cacheable-v6.4.1) (2026-01-26)


### Bug Fixes

* generate build ([b475b4d](https://github.com/emackie-eddaic/nestjs-services/commit/b475b4dcb50ba2dda4e99b26f59a25e34915d027))

## [6.4.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.3.0...nestjs-cacheable-v6.4.0) (2026-01-22)


### Features

* **deps:** bump `@nestjs/common` to `11.1.12` ([#119](https://github.com/emackie-eddaic/nestjs-services/issues/119)) ([a8b269b](https://github.com/emackie-eddaic/nestjs-services/commit/a8b269b698a45f5bb4cad76d9406f6b79ae6b59f))
* **deps:** bump `@nestjs/swagger` to `11.2.5` ([a8b269b](https://github.com/emackie-eddaic/nestjs-services/commit/a8b269b698a45f5bb4cad76d9406f6b79ae6b59f))

## [6.3.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.2.0...nestjs-cacheable-v6.3.0) (2025-12-05)


### Features

* **deps:** resolve vulnerabilities ([#114](https://github.com/emackie-eddaic/nestjs-services/issues/114)) ([9294a07](https://github.com/emackie-eddaic/nestjs-services/commit/9294a076793c2e5107b5a8d98e93acf334cccb10))

## [6.2.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.1.0...nestjs-cacheable-v6.2.0) (2025-10-14)


### Features

* **deps:** bump packages ([6664bbc](https://github.com/emackie-eddaic/nestjs-services/commit/6664bbc9ca90e6b4934859b6094d60b57cfbdf8e))

## [6.1.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v6.0.0...nestjs-cacheable-v6.1.0) (2025-07-01)


### Features

* **deps:** bump the nestjs group with 2 updates ([#79](https://github.com/emackie-eddaic/nestjs-services/issues/79)) ([d119eed](https://github.com/emackie-eddaic/nestjs-services/commit/d119eeddc2bde9d64f70d3b2e59fae1387499227))

## [6.0.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v5.2.0...nestjs-cacheable-v6.0.0) (2025-06-01)


### ⚠ BREAKING CHANGES

* **packages/nestjs-cacheable:** remove nestjs v10 support

### Features

* **packages/nestjs-cacheable:** remove nestjs v10 support ([894ba16](https://github.com/emackie-eddaic/nestjs-services/commit/894ba16c9a83ba19a59a3f6d97089db17594b5de))

## [5.2.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v5.1.1...nestjs-cacheable-v5.2.0) (2025-04-07)


### Features

* **packages/nestjs-cacheable:** bump allowed nestjs versions ([f6e7042](https://github.com/emackie-eddaic/nestjs-services/commit/f6e7042a4e94eff81faffee526255e0312ea51ae))

## [5.1.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v5.1.0...nestjs-cacheable-v5.1.1) (2025-03-28)


### Bug Fixes

* run build ([88c8c97](https://github.com/emackie-eddaic/nestjs-services/commit/88c8c97cff5deec54acd0151696cec02df8aa94c))

## [5.1.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v5.0.1...nestjs-cacheable-v5.1.0) (2025-03-28)


### Features

* **deps:** bump `@nestjs/common` ([07ed45c](https://github.com/emackie-eddaic/nestjs-services/commit/07ed45c046d770f892e24ec99d85ba53b802b3b3))

## [5.0.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v5.0.0...nestjs-cacheable-v5.0.1) (2025-03-13)


### Bug Fixes

* **eddaic/nestjs-cacheable:** add `lookup` function back ([6501cdd](https://github.com/emackie-eddaic/nestjs-services/commit/6501cdd865e20ec4f73b65f481e2cff82ce17a6b))

## [5.0.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v4.0.0...nestjs-cacheable-v5.0.0) (2025-03-13)


### ⚠ BREAKING CHANGES

* **eddaic/nestjs-cacheable:** remove `lookup` function and make `cacheable` instance public

### Features

* **eddaic/nestjs-cacheable:** remove `lookup` function and make `cacheable` instance public ([981b4d3](https://github.com/emackie-eddaic/nestjs-services/commit/981b4d37fb71bd12e3db0f1fefa454e0f45dc066))

## [4.0.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.4.0...nestjs-cacheable-v4.0.0) (2025-03-02)


### ⚠ BREAKING CHANGES

* **deps:** update `nestjs` to `v11`
* **deps:** update to `node` to `v22` ([#35](https://github.com/emackie-eddaic/nestjs-services/issues/35))

### Features

* **deps:** bump `@maxmind/geoip2-node` to `6.0.0` ([d563a46](https://github.com/emackie-eddaic/nestjs-services/commit/d563a460dd993a612572a8eb585619a1ff8f95d0))
* **deps:** update `nestjs` to `v11` ([d563a46](https://github.com/emackie-eddaic/nestjs-services/commit/d563a460dd993a612572a8eb585619a1ff8f95d0))
* **deps:** update to `node` to `v22` ([#35](https://github.com/emackie-eddaic/nestjs-services/issues/35)) ([d563a46](https://github.com/emackie-eddaic/nestjs-services/commit/d563a460dd993a612572a8eb585619a1ff8f95d0))

## [3.4.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.3.1...nestjs-cacheable-v3.4.0) (2025-01-17)


### Features

* improve local package detection ([3cf74fa](https://github.com/emackie-eddaic/nestjs-services/commit/3cf74faa763082c01a7e711dff0d7b3e499f97c1))

## [3.3.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.3.0...nestjs-cacheable-v3.3.1) (2025-01-16)


### Bug Fixes

* use npm install when installing release packages ([cb58337](https://github.com/emackie-eddaic/nestjs-services/commit/cb583372da5e92753761244381ed8ccd0979c2ef))

## [3.3.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.2.0...nestjs-cacheable-v3.3.0) (2025-01-16)


### Features

* update package `repository.url` ([a85e79c](https://github.com/emackie-eddaic/nestjs-services/commit/a85e79c7148d34c05b3870baf2136f60fa55e6cc))

## [3.2.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.1.0...nestjs-cacheable-v3.2.0) (2025-01-16)


### Features

* empty commit ([b2658cb](https://github.com/emackie-eddaic/nestjs-services/commit/b2658cb3941a869348c8b4fe2ea993e88cc8173f))

## [3.1.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.0.2...nestjs-cacheable-v3.1.0) (2025-01-16)


### Features

* empty commit ([2739fbd](https://github.com/emackie-eddaic/nestjs-services/commit/2739fbde3746c990387abd957f60a71de9555073))


### Bug Fixes

* empty commit ([e576c72](https://github.com/emackie-eddaic/nestjs-services/commit/e576c72d5482863367414eb941b76ab4e9019dff))

## [3.0.2](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.0.1...nestjs-cacheable-v3.0.2) (2025-01-16)


### Bug Fixes

* add release action ([3005da1](https://github.com/emackie-eddaic/nestjs-services/commit/3005da139e320281bb52b6deadf552c3c8f7760a))

## [3.0.1](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.0.0...nestjs-cacheable-v3.0.1) (2025-01-16)


### Bug Fixes

* move packages to monorepo ([832cce3](https://github.com/emackie-eddaic/nestjs-services/commit/832cce33f638809afa4484f42ce715682df13a41))

## [1.4.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v1.3.0...nestjs-cacheable-v1.4.0) (2025-01-16)


### Features

* move packages to monorepo ([b31efd7](https://github.com/emackie-eddaic/nestjs-services/commit/b31efd73906d27a478e2f31f96b172ea8902a79a))

## [3.1.0](https://github.com/emackie-eddaic/nestjs-services/compare/nestjs-cacheable-v3.0.0...nestjs-cacheable-v3.1.0) (2025-01-16)


### Features

* move packages into monorepo ([6aabceb](https://github.com/emackie-eddaic/nestjs-services/commit/6aabcebdef44b59de9aa7b13754c944e1e7241eb))
