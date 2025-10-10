import Link from 'next/link';
import css from './Header.module.css';

const Header = () => {
  return (
    <header className={css.header}>
      <nav className={css.nav}>
        <Link href={'/'} className={css.link}>
          <svg width={136} height={16}>
            <use href={'/images/sprite.svg#icon-icon-logo-1'}></use>
          </svg>
        </Link>
        <ul className={css.navList}>
          <li>
            <Link href={'/'} className={css.navLink}>
              Home
            </Link>
          </li>
          <li>
            <Link href={'/catalog/filter'} className={css.navLink}>
              Catalog
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
