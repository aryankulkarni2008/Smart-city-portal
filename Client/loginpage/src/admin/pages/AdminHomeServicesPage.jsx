import { useState } from 'react';
import AdminCategoryNoticeModal from '../components/AdminCategoryNoticeModal.jsx';
import AdminPageHeader from '../components/AdminPageHeader.jsx';
import AdminPosterCard from '../components/AdminPosterCard.jsx';
import AdminPosterGrid from '../components/AdminPosterGrid.jsx';
import { HOME_SERVICE_ADMIN_CATEGORIES } from '../data/adminCatalog.js';

export default function AdminHomeServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div>
      <AdminPageHeader
        badge="Home Services"
        title="Municipal Service Categories"
        description="Explore a wide range of local services available across Ahilyanagar. Connect with service providers, compare their details, and book services conveniently."
      />

      <AdminPosterGrid>
        {HOME_SERVICE_ADMIN_CATEGORIES.map((category) => (
          <AdminPosterCard
            key={category.id}
            title={category.title}
            description={category.description}
            image={category.image}
            iconKey={category.iconKey}
            actionLabel="View Services"
            onAction={() => setSelectedCategory(category)}
          />
        ))}
      </AdminPosterGrid>

      <AdminCategoryNoticeModal
        category={selectedCategory}
        moduleName="Home Services"
        onClose={() => setSelectedCategory(null)}
      />
    </div>
  );
}
