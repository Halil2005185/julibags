import { useRef, useState } from "react";
import ItemCard from "../itemCcrd/itemCard";
import Pagination from "../Pagination/pagination";
import products from "../../data/products";

const PAGE_SIZE = 12

function CardList({ categorySlug }) {
    const listRef = useRef(null)
    const [currentPage, setCurrentPage] = useState(1)
    const handlePageChange = (page) => {
        setCurrentPage(page)
        listRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    const filtered = categorySlug
        ? products.filter((product) => product.category === categorySlug)
        : products
    const pageCount = Math.ceil(filtered.length / PAGE_SIZE)
    const bags = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

    return (
        <div ref={listRef} className="max-w-7xl mx-auto px-5 sm:px-10 pt-8 pb-20 scroll-mt-20">
            <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
                {bags.map((bag) => (
                    <ItemCard key={bag.id} bag={bag} />
                ))}
            </section>

            {pageCount > 1 && (
                <Pagination
                    currentPage={currentPage}
                    setCurrentPage={handlePageChange}
                    pageCount={pageCount}
                />
            )}
        </div>
    )
}

export default CardList
