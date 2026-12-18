import { Link } from "react-router-dom"
import Categories from "../Categories/categories"

const arches = [
    { image: "/images/products/girls-bags-1-1.webp", alt: "حقيبة لؤلؤ بيضاء بفيونكة", className: "mt-16 sm:mt-24", position: "50% 60%" },
    { image: "/images/products/crochet-bags-1-1.webp", alt: "حقيبة كروشيه على شكل وردة حمراء", className: "", position: "50% 70%" },
    { image: "/images/products/frame-bags-1-1.webp", alt: "حقيبة فريم خضراء من الكريستال", className: "mt-10 sm:mt-14", position: "50% 60%" },
]

function Hero() {
    return (
        <>
            <section className="bg-gradient-to-b from-blush to-petal overflow-hidden">
                <div className="max-w-7xl mx-auto px-5 sm:px-10 pt-12 pb-16 lg:py-20 grid lg:grid-cols-[5fr_7fr] gap-12 items-center">
                    <div className="rise text-center lg:text-right">
                        <h1 className="font-display font-bold text-wine text-[44px] sm:text-6xl xl:text-7xl leading-[1.35] sm:leading-[1.35] xl:leading-[1.35]">
                            حقيبة تشبهكِ
                            <br />
                            وتحمل اسمكِ
                        </h1>
                        <p className="mt-5 text-lg sm:text-xl leading-relaxed text-mauve">
                            حقائب جولي من اللؤلؤ والخرز والكروشيه.
                        </p>
                        <a
                            href="#products"
                            className="inline-block mt-8 rounded-full bg-wine text-white text-lg font-bold px-10 pt-4 pb-3.5 shadow-lg shadow-wine/25 hover:bg-ink transition-colors"
                        >
                            شاهدي الحقائب
                        </a>
                    </div>

                    <div className="grid grid-cols-3 gap-3 sm:gap-6">
                        {arches.map(({ image, alt, className, position }, i) => (
                            <div key={image} className={className}>
                                <div className="rise arch border-2 border-gold/70 p-1.5 sm:p-2.5" style={{ animationDelay: `${0.15 + i * 0.15}s` }}>
                                    <img src={image} alt={alt} className="arch w-full h-full object-cover" style={{ objectPosition: position }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pt-6 sm:pt-10">
                <Categories />
            </section>

            <section className="max-w-7xl mx-auto px-3 sm:px-10 pt-16 sm:pt-24">
                <div className="bg-wine text-white rounded-[36px] overflow-hidden grid md:grid-cols-2 items-center">
                    <div className="px-7 sm:px-14 py-12 text-center md:text-right">
                        <h2 className="font-display font-semibold text-4xl sm:text-5xl leading-[1.4] sm:leading-[1.4]">اختاري الاسم ولون الساتان</h2>
                        <p className="mt-4 text-lg leading-relaxed text-white/80">
                            اسمكِ أو حرفكِ الأول على حقيبة من اللؤلؤ أو الكريستال.
                        </p>
                        <Link
                            to="/category/name-bags"
                            className="inline-block mt-8 rounded-full bg-white text-wine font-bold px-8 pt-3.5 pb-3 hover:bg-blush transition-colors"
                        >
                            حقائب الاسم
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 h-72 sm:h-[420px]">
                        <img src="/images/products/name-bags-4-1.webp" alt="حقيبة لؤلؤ بكيس ساتان عنابي" loading="lazy" className="w-full h-full min-h-0 object-cover object-[50%_70%]" />
                        <img src="/images/products/name-bags-4-3.webp" alt="الحقيبة نفسها بكيس ساتان أبيض" loading="lazy" className="w-full h-full min-h-0 object-cover object-[50%_70%]" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero
