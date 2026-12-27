import { TimelineItem } from "../motion/TimelineItem"

interface TimeLineListProps {
  title: string
  description: string
}

export const TimeLineList = ({ title, description }: TimeLineListProps) => {
  return (
    <TimelineItem className="pb-5 last:mb-5 last:pb-0 lg:pb-10 lg:last:mb-10 lg:last:pb-0 [--dot-top:0.5rem] [--indent:1rem]">
      <h3 className="font-display text-lg lg:text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="mb-4 text-base lg:text-lg leading-relaxed font-normal text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </TimelineItem>
  )
}
