'use client';
import Button from '@/components/UI/Button';
import css from './page.module.css';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const handleChangeRoute = () => {
    router.push('/catalog/filter');
  };

  return (
    <main>
      <div className={css.container}>
        <div className={css.hero}>
          <h1 className={css.title}>Campers of your dreams</h1>
          <p className={css.text}>
            You can find everything you want in our catalog
          </p>
          <Button
            label={'View Now'}
            type="button"
            onClick={handleChangeRoute}
          ></Button>
        </div>
      </div>
    </main>
  );
}
