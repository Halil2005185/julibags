import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

function Pagination({ currentPage, setCurrentPage, pageCount }) {
    const arrow = "w-11 h-11 flex items-center justify-center text-2xl hover:text-rose transition-colors disabled:opacity-25 disabled:pointer-events-none"

    return (
        <nav aria-label="صفحات المنتجات" className="flex justify-center items-center gap-1 mt-16">
            <button
                aria-label="الصفحة السابقة"
                className={arrow}
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(currentPage - 1)}
            >
                <MdKeyboardArrowRight />
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map(page => (
                <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`w-11 h-11 rounded-full transition-colors ${currentPage === page
                        ? "bg-wine text-white"
                        : "hover:text-rose"
                        }`}
                >
                    {page}
                </button>
            ))}
            <button
                aria-label="الصفحة التالية"
                className={arrow}
                disabled={currentPage >= pageCount}
                onClick={() => setCurrentPage(currentPage + 1)}
            >
                <MdKeyboardArrowLeft />
            </button>
        </nav>
    );
}
export default Pagination;
