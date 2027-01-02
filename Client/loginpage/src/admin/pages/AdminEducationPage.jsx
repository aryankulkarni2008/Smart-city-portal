import { useState } from 'react';
import AdminCategoryNoticeModal from '../components/AdminCategoryNoticeModal.jsx';
import AdminPageHeader from '../components/AdminPageHeader.jsx';
import AdminPosterCard from '../components/AdminPosterCard.jsx';
import AdminPosterGrid from '../components/AdminPosterGrid.jsx';
import { EDUCATION_ADMIN_CATEGORIES } from '../data/adminCatalog.js';

export default function AdminEducationPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div>
      <AdminPageHeader
        badge="Education Administration"
        title="Education & Learning Categories"
        description="Explore educational institutions and learning opportunities available across Ahilyanagar."
      />

      <AdminPosterGrid>
        {EDUCATION_ADMIN_CATEGORIES.map((category) => (
          <AdminPosterCard
            key={category.id}
            title={category.title}
            description={category.description}
            image={category.image}
            iconKey={category.iconKey}
            actionLabel="Explore"
            onAction={() => setSelectedCategory(category)}
          />
        ))}
      </AdminPosterGrid>

      <AdminCategoryNoticeModal
        category={selectedCategory}
        moduleName="Education Administration"
        onClose={() => setSelectedCategory(null)}
      />
    </div>
  );
}
