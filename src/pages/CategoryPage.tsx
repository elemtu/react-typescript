import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Details } from '../model/product';
import {useProducts} from '../hooks/useProducts';

function CategoryPage() {
  const { categoryName } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { filterByCategory } = useProducts();

  useEffect(() => {
    try {
      filterByCategory(categoryName ?? null);
    } catch (e) {
      setError('Failed to load product');
    } finally {
      setIsLoading(false);
    }
  }, [categoryName]); 

  const filteredCategoryProducts = filterByCategory(categoryName ?? null) as Details[];

  if (isLoading) {
    return <div>Loading Posts</div>
  }
  if (error) {
    return <div>Error: {error}</div>
  }
  return (
    <>
      <div className="card">
        <div className="bg-white">
          <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-0">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 capitalize">{categoryName}</h2>

            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">

              {filteredCategoryProducts.map(detail => {
                return (
                  <div key={detail.id ?? detail.title} className="group relative">
                    {detail.thumbnail ? (
                      <Link to={`/products/${decodeURIComponent(detail.title)}`}>
                        <img src={detail.thumbnail} alt={detail.title} className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80" />
                      </Link>
                    ) : (
                      <div className="aspect-square w-full rounded-md bg-gray-200 lg:aspect-auto lg:h-80" />
                    )}
                    <div className="mt-4 flex justify-between">
                      <div>
                        <h3 className="text-sm text-gray-700">
                          <Link to={`/products/${decodeURIComponent(detail.title)}`}>
                            <span aria-hidden="true" className="hover:underline">{detail.title}</span>
                          </Link>
                        </h3>
                      </div>
                      <p className="text-sm font-medium text-gray-900">{detail.price}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>


      </div>
    </>
  )
}

export default CategoryPage;