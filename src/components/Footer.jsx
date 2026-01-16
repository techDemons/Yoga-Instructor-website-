import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          
          <div className="flex flex-col gap-4">
            <img
              src="https://img.freepik.com/free-vector/international-yoga-day-21st-june-vector-illustration_460848-13185.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Yoga Institute"
              className="w-32 rounded-lg"
            />
            <h2 className="text-xl font-semibold text-white">
              Dr. Nikhil Yoga Institute
            </h2>
            <p className="text-sm text-gray-400">
              Empowering mind, body & soul through authentic yoga practices.
            </p>
          </div>

       
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li className="hover:text-amber-400 cursor-pointer">Products</li>
              <li className="hover:text-amber-400 cursor-pointer">
                Special Services
              </li>
              <li className="hover:text-amber-400 cursor-pointer">Orders</li>
              <li className="hover:text-amber-400 cursor-pointer">Careers</li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Follow Us
            </h3>
            <ul className="space-y-2">
              <li className="hover:text-amber-400 cursor-pointer">Instagram</li>
              <li className="hover:text-amber-400 cursor-pointer">Facebook</li>
              <li className="hover:text-amber-400 cursor-pointer">Twitter</li>
              <li className="hover:text-amber-400 cursor-pointer">LinkedIn</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              <li className="hover:text-amber-400 cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-amber-400 cursor-pointer">
                Terms & Conditions
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Dr. Nikhil Yoga Institute. All rights reserved.
        </div>
      </section>
    </footer>
  );
};

export default Footer;
