import Link from 'next/link';

const Header = () => {
  return (
    <header>
      <nav>
        <Link href={'/'}>
          Travel<span>Trucks</span>
        </Link>
        <ul>
          <li>
            <Link href={'/'}>Home</Link>
          </li>
          <li>
            <Link href={'/catalog'}>Catalog</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
