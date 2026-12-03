import { Injectable, Module, type OnApplicationShutdown } from '@nestjs/common';
import { CacheableService } from './cacheable.service';

@Injectable()
class CacheableShutdown implements OnApplicationShutdown {
  constructor(private readonly service: CacheableService) {}

  onApplicationShutdown(): void {
    if (!(this.service instanceof CacheableService)) {
      return;
    }

    // cacheable-lookup 6 has no public method to stop its DNS fallback timer.
    const cacheable = this.service
      .cacheable as typeof this.service.cacheable & {
      _fallbackInterval?: ReturnType<typeof setInterval>;
    };
    clearInterval(cacheable._fallbackInterval);
  }
}

@Module({
  exports: [CacheableService],
  providers: [CacheableService, CacheableShutdown],
})
export class CacheableModule {}
