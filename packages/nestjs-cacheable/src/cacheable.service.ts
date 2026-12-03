import { Injectable, type OnApplicationShutdown } from '@nestjs/common';
import CacheableLookup from 'cacheable-lookup';

@Injectable()
export class CacheableService implements OnApplicationShutdown {
  public readonly cacheable = new CacheableLookup();

  onApplicationShutdown(): void {
    // cacheable-lookup 6 has no public method to stop its DNS fallback timer.
    const { _fallbackInterval } = this.cacheable as CacheableLookup & {
      _fallbackInterval?: ReturnType<typeof setInterval>;
    };
    clearInterval(_fallbackInterval);
  }

  lookup() {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    return this.cacheable.lookup;
  }
}
