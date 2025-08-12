import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    // <nav className="bg-white shadow-lg">
    //   <div className="container mx-auto px-4">
    //     <div className="flex justify-between h-16">
    //       <div className="flex items-center">
    //         <Link to="/" className="text-2xl font-bold text-gray-800 nav_el">
    //           FaceApp
    //         </Link>
    //       </div>
          
    //       <div className="flex items-center space-x-4">
    //         {user ? (
    //           <>
    //             <Link to="/gallery" className="text-gray-600 hover:text-gray-900">
    //               Gallery
    //             </Link>
    //             <Link to="/upload" className="text-gray-600 hover:text-gray-900">
    //               Upload
    //             </Link>
    //             <Link to="/profile" className="text-gray-600 hover:text-gray-900">
    //               Profile
    //             </Link>
    //             <button
    //               onClick={logout}
    //               className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
    //             >
    //               Logout
    //             </button>
    //           </>
    //         ) : (
    //           <div style={{ display: "flex", flexDirection: "column" }}>
    //             <Link
    //               to="/login"
    //               className="text-gray-600 hover:text-gray-900 nav_el"
    //             >
    //               Login
    //             </Link>
    //             <Link
    //               to="/register"
    //               className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 nav_el"
    //             >
    //               Register
    //             </Link>
    //           </div>
    //         )}
    //       </div>
    //     </div>
    //   </div>
    // </nav>
    <nav className="navbar navbar-expand-lg navbar-light bg-light container">
  <a className="navbar-brand" href="#">FACE APP</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div class="collapse navbar-collapse" id="navbarTogglerDemo02">
    <ul class="navbar-nav mr-auto mt-2 mt-lg-0">
      <li class="nav-item active">
        <a class="nav-link" href="#">Home <span class="sr-only">(current)</span></a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Link</a>
      </li>
      <li class="nav-item">
        <a class="nav-link disabled" href="#">Disabled</a>
      </li>
    </ul>
    <form class="form-inline my-2 my-lg-0">
      
      <button class="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
    </form>
  </div>
</nav>
  );
}