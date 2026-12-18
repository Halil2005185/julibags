import { Link, NavLink } from "react-router-dom";
import LogoIcon from "/images/LogoImage.jpg"
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import categories from "../../data/categories";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
    const [token, setToken] = useState(localStorage.getItem("adminToken"))
    const navigate = useNavigate()
    useEffect(() => {
        function handleStorage() {
            setToken(localStorage.getItem("adminToken"))
        }
        window.addEventListener("storage", handleStorage)
        return () => window.removeEventListener("storage", handleStorage)
    }, [])
    function LongOut() {
        localStorage.removeItem("adminToken")
        localStorage.removeItem("tokenExpiry")
        window.dispatchEvent(new Event("storage"))

        navigate("/admin/adminLogin101")
    }
    const social = "w-11 h-11 flex items-center justify-center text-lg hover:text-rose transition-colors"
    const adminLink = "text-sm px-4 py-2 rounded-full border border-rose/40 hover:border-wine transition-colors"
    return (
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-blush">
            <div className="max-w-7xl mx-auto h-[72px] px-5 sm:px-10 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <img
                        src={LogoIcon}
                        className="w-12 h-12 rounded-full object-cover ring-1 ring-gold ring-offset-2"
                        alt=""
                    />
                    <span className="font-display text-2xl font-semibold text-wine">حقائب جولي</span>
                </Link>

                <nav aria-label="الأقسام" className="hidden lg:flex gap-6">
                    {categories.map(({ slug, navLabel, label }) => (
                        <NavLink
                            key={slug}
                            to={`/category/${slug}`}
                            className={({ isActive }) => `transition-colors ${isActive ? "text-wine font-bold" : "text-mauve hover:text-wine"}`}
                        >
                            {navLabel || label}
                        </NavLink>
                    ))}
                </nav>

                {token ? (
                    <div className="flex items-center gap-2">
                        <Link className={adminLink} to="/admin/adminMain">لوحة التحكم</Link>
                        <button className={adminLink} onClick={LongOut}>تسجيل الخروج</button>
                    </div>
                ) : (
                    <div className="flex items-center -ml-3">
                        <a className={social} aria-label="TikTok" href="https://www.tiktok.com/@juli.bags?_r=1&_t=ZS-94zJ1SB1iEB">
                            <FaTiktok />
                        </a>
                        <a className={social} aria-label="Instagram" href="https://www.instagram.com/juli.bags24?igsh=MmFhdXJqNzk1emRn">
                            <FaInstagram />
                        </a>
                        <a className={social} aria-label="WhatsApp" href="https://wa.me/905342170870">
                            <FaWhatsapp />
                        </a>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header
