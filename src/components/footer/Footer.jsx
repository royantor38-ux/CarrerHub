const Footer = () => {
    return (
        <footer className="bg-[#111827] text-white mt-24">
            <div className="max-w-6xl mx-auto p-20 py-30 grid grid-cols-1 md:grid-cols-6 gap-12">

                <aside className="md:col-span-2">
                    <h2 className="text-3xl font-bold mb-8">CareerHub</h2>
                    <p className="text-gray-400 leading-7">
                        There are many variations of passages of Lorem Ipsum , but the majority have suffered alteration in some form.
                    </p>
                </aside>
                <nav className="flex flex-col gap-3 ">
                    <h6 className="text-xl font-semibold text-white">Company</h6>
                    <a className="text-gray-400 hover:text-white transition">About Us</a>
                    <a className="text-gray-400 hover:text-white transition">Work</a>
                    <a className="text-gray-400 hover:text-white transition">Latest News</a>
                    <a className="text-gray-400 hover:text-white transition">Careers</a>
                </nav>
                <nav className="flex flex-col gap-3">
                    <h6 className="footer-title text-xl font-semibold text-white">Product</h6>
                    <a className="text-gray-400 hover:text-white transition">Prototype</a>
                    <a className="text-gray-400 hover:text-white transition">Plane & Pricing</a>
                    <a className="text-gray-400 hover:text-white transition">Customers</a>
                    <a className="text-gray-400 hover:text-white transition">Integrations</a>
                </nav>
                <nav className="flex flex-col gap-3">
                    <h6 className="footer-title text-xl font-semibold text-white">Support</h6>
                    <a className="text-gray-400 hover:text-white transition">Help Desk</a>
                    <a className="text-gray-400 hover:text-white transition">Sales</a>
                    <a className="text-gray-400 hover:text-white transition">Become a Partner</a>
                    <a className="text-gray-400 hover:text-white transition">Developers</a>
                </nav>
                <nav className="flex flex-col gap-3">
                    <h6 className="footer-title text-xl font-semibold text-white">Contact</h6>
                    <a className="text-gray-400 hover:text-white transition whitespace-nowrap">410 DOHS, Mohakhali</a>
                    <a className="text-gray-400 hover:text-white transition">+76543201</a>
                </nav>
            </div>
        </footer>

    );
};

export default Footer;