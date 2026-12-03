import { Logger } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { CacheableModule } from './cacheable.module';
import { CacheableService } from './cacheable.service';

describe('CacheableService', () => {
  let service: CacheableService;
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [CacheableModule],
      providers: [
        {
          provide: 'CONSUMER',
          inject: [CacheableService],
          useFactory: (cacheable: CacheableService) => cacheable,
        },
      ],
    }).compile();

    service = module.get<CacheableService>('CONSUMER');
  });

  afterEach(async () => {
    await module.close();
  });

  it('exports the service to importing modules', () => {
    expect(service).toBeDefined();
  });
});

it('clears the DNS fallback interval when the Nest application context closes', async () => {
  jest.useFakeTimers();

  try {
    const module = await Test.createTestingModule({
      imports: [CacheableModule],
    }).compile();

    const timersBeforeClose = jest.getTimerCount();
    await module.close();

    expect(timersBeforeClose).toBe(1);
    expect(jest.getTimerCount()).toBe(0);
  } finally {
    jest.useRealTimers();
  }
});

it('closes cleanly when CacheableService is overridden with a lookup mock', async () => {
  const logError = jest.spyOn(Logger, 'error').mockImplementation(() => {});

  try {
    const module = await Test.createTestingModule({
      imports: [CacheableModule],
    })
      .overrideProvider(CacheableService)
      .useValue({ lookup: jest.fn() })
      .compile();

    await module.close();

    expect(logError).not.toHaveBeenCalled();
  } finally {
    logError.mockRestore();
  }
});
