import { Link } from "react-router-dom"

function NotFound() {
    return (
        <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5 py-20">
            <h1 className="font-display text-5xl sm:text-6xl leading-normal">الصفحة غير موجودة</h1>
            <p className="mt-3 text-lg text-mauve">ربما تم نقلها أو أن الرابط غير صحيح.</p>
            <Link to="/" className="mt-9 rounded-full bg-wine text-white font-bold px-8 py-3.5 hover:bg-ink transition-colors">
                العودة إلى الصفحة الرئيسية
            </Link>
        </section>
    )
}

export default NotFound
