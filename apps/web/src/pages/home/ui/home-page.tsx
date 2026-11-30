import { useLoaderData } from 'react-router';
import type { HomeData } from '../api/home-loader';

// Page provisoire de la fondation : remplacée par la première story à interface.
export function HomePage() {
  const { apiStatus } = useLoaderData<HomeData>();
  return (
    <main>
      <h1>habit-tracker</h1>
      <p>API : {apiStatus}</p>
    </main>
  );
}
