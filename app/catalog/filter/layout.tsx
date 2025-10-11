import css from '../../../components/CatalogLayout/CatalogLayout.module.css';

type Prop = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

export default function CatalogSidebar({ children, sidebar }: Prop) {
  return (
    <section className={css.container}>
      <aside className={css.sidebar}>{sidebar}</aside>
      <div className={css.catalog}>{children}</div>
    </section>
  );
}
