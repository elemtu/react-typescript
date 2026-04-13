import { Link } from 'react-router-dom';
import Slider from '../components/Slider';
function Home() {
  

  return (
    
    <main className="main-content flex-grow  pb-16">
      <Slider/>
      <h1 className='mt-10'>Lorem Ipsum</h1>
      <div className="flex-column-carousel">
        <div className="carousel-item">
          <Link to="/category/beauty">
            <img src="https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp" alt="Description" className="w-full h-auto object-cover" />
            <a href="#" className="carousel-item--link "></a>
          <div className="carousel-item--overlay"></div>
          <div className="carousel-item--copy">
            <h1>Beauty</h1>
          </div>
          </Link>
        </div>
        <div className="carousel-item">
          <Link to="/category/fragrances">
            <img src="https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp" alt="Description" className="w-full h-auto object-cover" />
            <a href="#" className="carousel-item--link "></a>
          <div className="carousel-item--overlay"></div>
          <div className="carousel-item--copy">
            <h1>Fragrances</h1>
          </div>
          </Link>
        </div>
        <div className="carousel-item">
          <Link to="/category/furniture">
            <img src="https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp" alt="Description" className="w-full h-auto object-cover" />
            <a href="#" className="carousel-item--link "></a>
          <div className="carousel-item--overlay"></div>
          <div className="carousel-item--copy">
            <h1>Furniture</h1>
          </div>
          </Link>
        </div>
        <div className="carousel-item">
          <Link to="/category/furniture">
            <img src="https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp" alt="Description" className="w-full h-auto object-cover" />
            <a href="#" className="carousel-item--link "></a>
            <div className="carousel-item--overlay"></div>
            <div className="carousel-item--copy">
              <h1>Groceries</h1>
            </div>
          </Link>
        </div>
      </div>

      <div className=''>
        <h2>Lorem Ipsum is simply dummy text.</h2>
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 lg:gap-4 overflow-x-auto flex-nowrap flex md:overflow-visible md:flex-wrap snap-x snap-mandatory lg:p-4">

        <div className="">
          <Link to="http://localhost:5173/products/27">
            <img src="https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp" alt="Description" className="mx-auto max-w-[350px]" />          
            <p className="mt-2 text-sm text-center text-gray-500">
              Honey Jar
            </p>
          </Link>
        </div>

        <div className="">
          <Link to="http://localhost:5173/products/28">
            <img src="https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp" alt="Description" className="mx-auto max-w-[350px]" />
            <p className="mt-2 text-sm text-center text-gray-500">
              Ice Cream
            </p>
          </Link>
        </div>

        <div className="">
          <Link to="http://localhost:5173/products/22">
            <img src="https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp" alt="Description" className="mx-auto max-w-[350px]" />
            <p className="mt-2 text-sm text-center text-gray-500">
              Dog Food
          </p>
          </Link>
        </div>
        <div className="">
          <Link to="http://localhost:5173/products/27">
            <img src="https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp" alt="Description" className="mx-auto max-w-[350px]" />
            <p className="mt-2 text-sm text-center text-gray-500">
              Honey Jar
            </p>
          </Link>
        </div>

        <div className="">
          <Link to="http://localhost:5173/products/28">
            <img src="https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp" alt="Description" className="mx-auto max-w-[350px]" />
            <p className="mt-2 text-sm text-center text-gray-500">
              Ice Cream
            </p>
          </Link>
        </div>

        <div className="">
          <Link to="http://localhost:5173/products/22">
            <img src="https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp" alt="Description" className="mx-auto max-w-[350px]" />
            <p className="mt-2 text-sm text-center text-gray-500">
              Dog Food
            </p>
          </Link>
        </div>




      </div>

    </main>
  );
}

export default Home;