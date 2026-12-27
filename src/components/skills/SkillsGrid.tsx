import { mainHabilities, otherHabilities } from "./habilities"
import { useTranslation } from "../../hooks/useTranslation"
import { translate } from "../../i18n/translation"
import { useShownOnScroll } from "../../hooks/useShownOnScroll"

export const SkillsGrid = () => {
  const t = useTranslation({
    alsoWorkWith: { es: "También trabajo con", en: "I also work with" },
  })
  const [mainRef, mainShown] = useShownOnScroll<HTMLUListElement>()
  const [otherRef, otherShown] = useShownOnScroll<HTMLUListElement>()

  return (
    <div className="mx-auto max-w-6xl">
      <ul
        ref={mainRef}
        data-shown={mainShown}
        className="cascade grid grid-cols-2 gap-3.5 md:grid-cols-5"
      >
        {mainHabilities.map(({ img, label }, index) => (
          <li
            key={label}
            style={{ "--i": index }}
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
        {t.alsoWorkWith}
      </p>
      <ul
        ref={otherRef}
        data-shown={otherShown}
        className="cascade flex flex-wrap justify-center gap-2 [--step:40ms]"
      >
        {otherHabilities.map(({ icon: Icon, label }, index) => (
          <li
            key={translate(label)}
            style={{ "--i": index }}
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 font-medium text-gray-900 dark:border-gray-700 dark:text-gray-100"
          >
            <Icon
              aria-hidden="true"
              className="size-4.5 shrink-0 text-primaryInk dark:text-primaryDark"
            />
            {translate(label)}
          </li>
        ))}
      </ul>
    </div>
  )
}
