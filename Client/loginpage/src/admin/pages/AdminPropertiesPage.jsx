import { useState } from 'react';
import AdminCategoryNoticeModal from '../components/AdminCategoryNoticeModal.jsx';
import AdminPageHeader from '../components/AdminPageHeader.jsx';
import AdminPosterCard from '../components/AdminPosterCard.jsx';
import AdminPosterGrid from '../components/AdminPosterGrid.jsx';
import { PROPERTY_ADMIN_CATEGORIES } from '../data/adminCatalog.js';

export default function AdminPropertiesPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div>
      <AdminPageHeader
        badge="Find Your Home"
        title="All Property Services & Categories"
        description="Inspect Ahilyanagar residential, commercial, hostel, MahaRERA agent, and builder categories prepared for database integration."
      />

      <AdminPosterGrid>
        {PROPERTY_ADMIN_CATEGORIES.map((category) => (
          <AdminPosterCard
            key={category.id}
            title={category.title}
            description={category.description}
            image={category.image}
            countLabel={category.countLabel}
            actionLabel="Explore"
            onAction={() => setSelectedCategory(category)}
          />
        ))}
      </AdminPosterGrid>

      <AdminCategoryNoticeModal
        category={selectedCategory}
        moduleName="Find Your Home"
        onClose={() => setSelectedCategory(null)}
      />
    </div>
  );
}
