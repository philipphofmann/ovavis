import { atomFeed } from '../../atom';

export function GET() {
  return new Response(atomFeed('es'), { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
