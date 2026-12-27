import { mainHabilities, otherHabilities } from "./habilities"

export const SkillsGrid = () => {
  return (
    <div className="mx-auto max-w-6xl">
      <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-5">
        {mainHabilities.map(({ img, label }) => (
          <li
            key={label}
            className="flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-3 py-6 font-display text-lg font-semibold text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            <img
              src={img}
              alt=""
              loading="lazy"
              decoding="async"
              className="size-14 object-contain"
            />
            {label}
          </li>
        ))}
      </ul>
      <p className="mt-9 mb-4 text-center text-gray-600 dark:text-gray-300">
        También trabajo con
      </p>
      <ul className="flex flex-wrap justify-center gap-2">
        {otherHabilities.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 font-medium text-gray-900 dark:border-gray-700 dark:text-gray-100"
          >
            <Icon
              aria-hidden="true"
              className="size-4.5 shrink-0 text-primaryInk dark:text-primaryDark"
            />
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
