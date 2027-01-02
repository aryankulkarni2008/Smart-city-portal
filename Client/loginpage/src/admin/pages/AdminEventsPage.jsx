import { useState } from 'react';
import AdminCategoryNoticeModal from '../components/AdminCategoryNoticeModal.jsx';
import AdminPageHeader from '../components/AdminPageHeader.jsx';
import AdminPosterCard from '../components/AdminPosterCard.jsx';
import AdminPosterGrid from '../components/AdminPosterGrid.jsx';
import { EVENT_ADMIN_CATEGORIES } from '../data/adminCatalog.js';

export default function AdminEventsPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div>
      <AdminPageHeader
        badge="Events Administration"
        title="Explore Civic & Cultural Events in Ahilyanagar"
        description="Find festivals, celebrations, public gatherings, competitions and community activities across the city."
      />

      <AdminPosterGrid>
        {EVENT_ADMIN_CATEGORIES.map((category) => (
          <AdminPosterCard
            key={category.id}
            title={category.title}
            description={category.description}
            image={category.image}
            actionLabel="Open Category"
            onAction={() => setSelectedCategory(category)}
          />
        ))}
      </AdminPosterGrid>

      <AdminCategoryNoticeModal
        category={selectedCategory}
        moduleName="Events Administration"
        onClose={() => setSelectedCategory(null)}
      />
    </div>
  );
}
