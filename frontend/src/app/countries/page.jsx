import { portal } from '@/lib/wordpress';
import CountryDirectory from './directory';
export const metadata = { title: 'Country & dialing code directory | DedaHub' };
export default async function Page() {
  return (
    <div className="wrap block-space">
      <h1 className="headline">Countries &amp; territories</h1>
      <p className="my-4">
        Find the dialing prefix for your student form. Choose an international number where a territory has no
        single prefix.
      </p>
      <CountryDirectory rows={(await portal()).countries} />
    </div>
  );
}
