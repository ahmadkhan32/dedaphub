import { permanentRedirect } from 'next/navigation';
export default async function Legacy({ params }) {
  permanentRedirect('/universities/' + encodeURIComponent((await params).slug) + '#fees');
}
