import CardList from "../../components/CardList/cardList"
import Hero from "../../components/Hero/hero"
import ScrollTop from "../../components/ScrollToTop/scrollTop"

function Home() {
    return (
        <section>
            <Hero />
            <div id="products" className="max-w-7xl mx-auto px-5 sm:px-10 pt-16 sm:pt-24 scroll-mt-10 text-center">
                <h2 className="font-display font-bold text-wine text-4xl sm:text-5xl leading-normal sm:leading-normal">كل الحقائب والهدايا</h2>
            </div>
            <CardList />
            <ScrollTop />
        </section>
    )
}
export default Home
