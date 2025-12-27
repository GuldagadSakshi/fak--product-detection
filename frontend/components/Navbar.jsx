import { LogOut, Shield, Menu, X } from "lucide-react";
import { useState } from "react";
import { getUser, logout } from "../api";

export default function Navbar({ onLogout, currentPage, onNavigate }) {
  const user = getUser();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    onLogout && onLogout();
  };

  const NavButton = ({ page, label }) => (
    <button
      onClick={() => {
        onNavigate(page);
        setMenuOpen(false);
      }}
      className={`px-4 py-2 text-sm font-medium rounded-md w-full md:w-auto text-left md:text-center
        ${
          currentPage === page
            ? "bg-blue-100 text-blue-700"
            : "text-gray-700 hover:bg-gray-100"
        }`}
    >
      {label}
    </button>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP BAR */}
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <div className="flex items-center">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">
              Product Authentication
            </span>
          </div>

          {/* Desktop Menu */}
          {user && (
            <div className="hidden md:flex items-center space-x-4">

              {user.role === "manufacturer" && (
                <>
                  <NavButton page="dashboard" label="Dashboard" />
                  <NavButton page="products" label="My Products" />
                </>
              )}

              {user.role === "customer" && (
                <NavButton page="verify" label="Verify Product" />
              )}

              <div className="text-sm text-gray-700">
                <span className="font-medium">{user.name}</span>
                <span className="ml-1 text-gray-500">({user.role})</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          {user && (
            <button
              className="md:hidden p-2 rounded hover:bg-gray-100"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && user && (
          <div className="md:hidden pb-4 space-y-2">

            {user.role === "manufacturer" && (
              <>
                <NavButton page="dashboard" label="Dashboard" />
                <NavButton page="products" label="My Products" />
              </>
            )}

            {user.role === "customer" && (
              <NavButton page="verify" label="Verify Product" />
            )}

            <div className="text-sm text-gray-700 px-2">
              <span className="font-medium">{user.name}</span>
              <span className="ml-1 text-gray-500">({user.role})</span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md w-full"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}







// import { LogOut, Shield } from 'lucide-react';
// import { getUser, logout } from '../api';

// export default function Navbar({ onLogout, currentPage, onNavigate }) {
//   const user = getUser();

//   const handleLogout = () => {
//     logout();
//     if (onLogout) onLogout();
//   };

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <div className="flex items-center">
//             <Shield className="h-8 w-8 text-blue-600" />
//             <span className="ml-2 text-xl font-bold text-gray-900">
//               Product Authentication
//             </span>
//           </div>

//           {user && (
//             <div className="flex items-center space-x-4">
//               {user.role === 'manufacturer' && (
//                 <>
//                   <button
//                     onClick={() => onNavigate('dashboard')}
//                     className={`px-4 py-2 text-sm font-medium rounded-md ${
//                       currentPage === 'dashboard'
//                         ? 'bg-blue-100 text-blue-700'
//                         : 'text-gray-700 hover:bg-gray-100'
//                     }`}
//                   >
//                     Dashboard
//                   </button>
//                   <button
//                     onClick={() => onNavigate('products')}
//                     className={`px-4 py-2 text-sm font-medium rounded-md ${
//                       currentPage === 'products'
//                         ? 'bg-blue-100 text-blue-700'
//                         : 'text-gray-700 hover:bg-gray-100'
//                     }`}
//                   >
//                     My Products
//                   </button>
//                 </>
//               )}
//               {user.role === 'customer' && (
//                 <button
//                   onClick={() => onNavigate('verify')}
//                   className={`px-4 py-2 text-sm font-medium rounded-md ${
//                     currentPage === 'verify'
//                       ? 'bg-blue-100 text-blue-700'
//                       : 'text-gray-700 hover:bg-gray-100'
//                   }`}
//                 >
//                   Verify Product
//                 </button>
//               )}
//               <div className="text-sm text-gray-700">
//                 <span className="font-medium">{user.name}</span>
//                 <span className="ml-2 text-gray-500">({user.role})</span>
//               </div>
//               <button
//                 onClick={handleLogout}
//                 className="flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md"
//               >
//                 <LogOut className="h-4 w-4 mr-2" />
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }
