import { Injectable, type OnApplicationShutdown } from '@nestjs/common';
import CacheableLookup from 'cacheable-lookup';

interface CacheableLookupClient extends CacheableLookup {
  // cacheable-lookup binds lookup in its constructor.
  lookup: CacheableLookup['lookup'];
}

@Injectable()
export class CacheableService implements OnApplicationShutdown {
  public readonly cacheable: CacheableLookupClient = new CacheableLookup();

  onApplicationShutdown(): void {
    // cacheable-lookup 6 has no public method to stop its DNS fallback timer.
    const { _fallbackInterval } = this.cacheable as CacheableLookupClient & {
      _fallbackInterval?: ReturnType<typeof setInterval>;
    };
    clearInterval(_fallbackInterval);
  }
}
