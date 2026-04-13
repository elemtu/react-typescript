import { Link, useLocation } from "react-router-dom";

export default function Breadcrumb() {
  const location = useLocation();
  console.log("Current location:", location);
  let currentLink = ''
  const crumbs = location.pathname.split('/')
    .filter(crumb => crumb !== '')
    .map(crumb => {
      currentLink += `/${crumb}`;
      return (
        <li key={crumb} className="capitalize px-5 before:content-['>_'] before:text-gray-500 before:mr-5">
          <Link to={currentLink}>
            {decodeURIComponent(crumb)}
          </Link>
        </li>
      )
    });
  return (
     <nav aria-label="breadcrumb" className='m-8 py-8'>
      <ol className="flex items-center space-x-2 list-none">
          <Link to="/">Home</Link> {crumbs}
        </ol>
    </nav>
  )
};