export default function AdminPosterGrid({ children, columns = 'default' }) {
  const gridClass =
    columns === 'two'
      ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
      : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return <div className={gridClass}>{children}</div>;
}
