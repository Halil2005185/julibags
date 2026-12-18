import { NavLink } from "react-router-dom"
import categories from "../../data/categories"

// دوائر الأقسام بحلقة ذهبية مثل اللوغو
function Categories() {
    return (
        <nav aria-label="أقسام الحقائب" className="no-scrollbar overflow-x-auto">
            <div className="flex gap-5 sm:gap-9 w-max mx-auto px-5 py-3">
                {categories.map(({ slug, label, navLabel, image }) => (
                    <NavLink key={slug} to={`/category/${slug}`} className="group w-24 sm:w-32 text-center">
                        {({ isActive }) => (
                            <>
                                <span className={`block rounded-full p-1.5 border-2 transition-colors ${isActive ? "border-wine" : "border-gold/60 group-hover:border-gold"}`}>
                                    <span className="block rounded-full overflow-hidden aspect-square">
                                        <img
                                            src={image}
                                            alt=""
                                            className="w-full h-full object-cover object-[50%_60%] group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </span>
                                </span>
                                <span className={`block mt-3 sm:text-lg ${isActive ? "text-wine font-bold" : "font-medium"}`}>
                                    {navLabel || label}
                                </span>
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}

export default Categories
