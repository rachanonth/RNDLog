import { adClient } from '../adsense';

export function GET() {
  return new Response(adClient ? `google.com, ${adClient.slice(3)}, DIRECT, f08c47fec0942fa0\n` : '');
}
