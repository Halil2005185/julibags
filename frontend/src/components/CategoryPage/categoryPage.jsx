import CardList from "../CardList/cardList"
import Categories from "../Categories/categories"
import ScrollTop from "../ScrollToTop/scrollTop"
import categories from "../../data/categories"

function CategoryPage({ slug }) {
    const category = categories.find((item) => item.slug === slug)

    return (
        <section>
            <div className="bg-gradient-to-b from-blush to-petal pt-12 pb-6 text-center">
                <h1 className="font-display font-bold text-wine text-4xl sm:text-6xl leading-normal sm:leading-normal px-5">{category.label}</h1>
                <p className="mt-2 mb-8 px-5 text-lg text-mauve">{category.text}</p>
                <Categories />
            </div>
            <CardList categorySlug={slug} />
            <ScrollTop />
        </section>
    )
}

export default CategoryPage
