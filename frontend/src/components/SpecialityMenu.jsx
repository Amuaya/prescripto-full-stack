import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
  // New labels in the same order as your icons (index-based fallback)
  const newLabels = [
    'Carpentry',
    'Electrical Services',
    'Plumbing',
    'Repair Services',
    'Handyman',
    'Pest Control'
  ]

  // helper to make url-friendly slugs, e.g. "Electrical Services" -> "electrical-services"
  const slugify = (text) =>
    text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')      // replace spaces with -
      .replace(/[^\w\-]+/g, '')  // remove all non-word chars
      .replace(/\-\-+/g, '-')    // collapse multiple -

  return (
    <div id="speciality" className="flex flex-col items-center gap-4 py-16 text-[#262626]">
      <h1 className="text-3xl font-medium">Find by Trade</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Browse trusted service professionals by trade and schedule your booking hassle-free.
      </p>

      <div className="flex sm:justify-center gap-4 pt-5 w-full overflow-scroll">
        {specialityData.map((item, index) => {
          // If we have a new label for this index, use it; otherwise fall back to original
          const label = newLabels[index] || item.speciality || 'Service'
          const linkTo = `/providers/${slugify(label)}`

          return (
            <Link
              to={linkTo}
              onClick={() => scrollTo(0, 0)}
              className="flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500"
              key={index}
            >
              <img className="w-16 sm:w-24 mb-2" src={item.image} alt={label} />
              <p>{label}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default SpecialityMenu
