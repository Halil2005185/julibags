import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollTop() {
    const [show, setShow] = useState(false)

    useEffect(() => {
        const hanldeScroll = () => {
            if (window.scrollY > 200) {
                setShow(true)
            }
            else {
                setShow(false)
            }
        }

        window.addEventListener("scroll", hanldeScroll)

        return () => {
            window.removeEventListener("scroll", hanldeScroll)
        }
    }, [])

    function GoToTop() {
        window.scroll({
            top: 0,
            behavior: "smooth"
        })
    }
    return (
        <button
            onClick={GoToTop}
            aria-label="العودة إلى الأعلى"
            className={`fixed bottom-5 right-5 z-30 w-11 h-11 flex items-center justify-center rounded-full shadow-lg bg-wine text-white hover:bg-ink transition-opacity ${show ? "opacity-100" : "opacity-0 invisible"}`}
        >
            <FaArrowUp />
        </button>
    )
}
export default ScrollTop
