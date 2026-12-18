import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import { MdClose, MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md"
import { FaWhatsapp } from "react-icons/fa6"
import categories from "../../data/categories"
import 'swiper/css'
import 'swiper/css/pagination'

function ItemCard({ bag }) {
    const [swiperInstance, setSwiperInstance] = useState(null)
    const [lightbox, setLightbox] = useState(null)

    useEffect(() => {
        if (!lightbox) return
        const closeOnEscape = (e) => e.key === "Escape" && setLightbox(null)
        window.addEventListener("keydown", closeOnEscape)
        document.body.style.overflow = "hidden"
        return () => {
            window.removeEventListener("keydown", closeOnEscape)
            document.body.style.overflow = ""
        }
    }, [lightbox])

    function openWhatsApp(imageUrl) {
        const phone = "905342170870"
        const message = `Hello 👋 I want this product Image: ${new URL(imageUrl, window.location.origin).href}`
        const Url = `https://wa.me/${phone}/?text=${encodeURIComponent(message)}`
        window.open(Url, "_blank", "noopener,noreferrer")
    }

    const images = bag?.images || []
    const categoryLabel = categories.find((item) => item.slug === bag.category)?.label
    const arrow = "absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full shadow hidden sm:flex items-center justify-center bg-white text-wine text-2xl opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"

    return (
        <article className="bg-white rounded-[28px] p-2 sm:p-3 shadow-[0_10px_40px_-18px_rgba(110,28,54,0.35)] hover:shadow-[0_18px_50px_-16px_rgba(110,28,54,0.45)] transition-shadow duration-300">
            {lightbox && createPortal(
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={bag.name}
                    className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setLightbox(null)}
                >
                    <button
                        autoFocus
                        aria-label="إغلاق"
                        onClick={() => setLightbox(null)}
                        className="absolute top-4 left-4 w-11 h-11 flex items-center justify-center text-white text-3xl"
                    >
                        <MdClose />
                    </button>
                    <div className="bg-white max-w-full rounded-[28px] overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={lightbox}
                            alt={bag.name}
                            className="block mx-auto max-w-full max-h-[70vh] object-contain"
                        />
                        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                            <h3 className="text-lg font-bold">{bag.name}</h3>
                            <button
                                onClick={() => openWhatsApp(lightbox)}
                                className="px-6 py-3 rounded-full bg-wine hover:bg-ink text-white font-medium flex items-center gap-2 transition-colors"
                            >
                                <FaWhatsapp className="text-xl" />
                                اطلبيها عبر واتساب
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )}

            <div className="group relative rounded-[20px] overflow-hidden bg-blush">
                <Swiper
                    modules={[Pagination]}
                    pagination={{ clickable: true }}
                    onSwiper={setSwiperInstance}
                    className="product-swiper w-full aspect-[4/5]"
                >
                    {images.map((img) => (
                        <SwiperSlide key={img.url}>
                            <button
                                className="block w-full h-full cursor-zoom-in"
                                aria-label={`تكبير صورة ${bag.name}`}
                                onClick={() => setLightbox(img.url)}
                            >
                                <img
                                    className="w-full h-full object-cover"
                                    src={img.url}
                                    alt={bag.name}
                                    loading="lazy"
                                />
                            </button>
                        </SwiperSlide>
                    ))}
                </Swiper>
                {images.length > 1 && (
                    <>
                        <button aria-label="الصورة السابقة" className={`${arrow} right-3`} onClick={() => swiperInstance?.slidePrev()}>
                            <MdKeyboardArrowRight />
                        </button>
                        <button aria-label="الصورة التالية" className={`${arrow} left-3`} onClick={() => swiperInstance?.slideNext()}>
                            <MdKeyboardArrowLeft />
                        </button>
                    </>
                )}
            </div>

            <div className="flex items-end justify-between gap-2 px-2 pt-4 pb-2">
                <div>
                    <p className="text-sm text-mauve">{categoryLabel}</p>
                    <h3 className="mt-1 text-base sm:text-lg font-bold leading-snug">{bag.name}</h3>
                </div>
                <button
                    aria-label={`اطلبي ${bag.name} عبر واتساب`}
                    onClick={() => openWhatsApp(images[0].url)}
                    className="hidden sm:flex shrink-0 w-11 h-11 items-center justify-center rounded-full bg-blush text-wine text-xl hover:bg-wine hover:text-white transition-colors"
                >
                    <FaWhatsapp />
                </button>
            </div>
        </article>
    )
}

export default ItemCard
