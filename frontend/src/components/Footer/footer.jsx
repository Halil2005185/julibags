import { Link } from "react-router-dom";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import categories from "../../data/categories";

function Footer() {
    const year = new Date().getFullYear();
    const social = "w-11 h-11 flex items-center justify-center text-xl text-white/80 hover:text-white transition-colors";

    return (
        <footer className="mt-auto bg-wine text-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-10 py-14 flex flex-col md:flex-row justify-between gap-10">
                <div>
                    <p className="font-display text-4xl font-semibold leading-normal">حقائب جولي</p>
                    <div className="flex mt-4 -mr-3">
                        <a className={social} aria-label="WhatsApp" href="https://wa.me/905342170870" target="_blank" rel="noopener noreferrer">
                            <FaWhatsapp />
                        </a>
                        <a className={social} aria-label="Instagram" href="https://www.instagram.com/juli.bags24?igsh=MmFhdXJqNzk1emRn" target="_blank" rel="noopener noreferrer">
                            <FaInstagram />
                        </a>
                        <a className={social} aria-label="TikTok" href="https://www.tiktok.com/@juli.bags?_r=1&_t=ZS-94zJ1SB1iEB" target="_blank" rel="noopener noreferrer">
                            <FaTiktok />
                        </a>
                    </div>
                </div>

                <ul className="grid grid-cols-2 gap-x-12 gap-y-3 content-start">
                    {categories.map(({ slug, label }) => (
                        <li key={slug}>
                            <Link to={`/category/${slug}`} className="text-white/80 hover:text-white transition-colors">
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <p className="max-w-7xl mx-auto px-5 sm:px-10 pb-8 text-sm text-white/65">
                © {year} حقائب جولي. جميع الحقوق محفوظة.
            </p>
        </footer>
    );
}

export default Footer;
