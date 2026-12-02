"use client";
import { aboutTimelineData } from "@/src/constant/about.constant";
import { Sprout } from "lucide-react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

// Alternate forest / leaf-teal icons along the timeline
const iconColors = ["#2B7344", "#178A67", "#3A8E55", "#235C38"];

const AboutTimeLine = () => {
  return (
    <div className="overflow-x-hidden px-1" id="experience">
      <VerticalTimeline animate={true} lineColor="#BCDFC3">
        {aboutTimelineData.map((item, index) => (
          <VerticalTimelineElement
            visible={true}
            key={index}
            className={`vertical-timeline-element--${item.type}`}
            // card look comes from Tailwind classes so it also works in dark mode
            contentStyle={{ background: "transparent", boxShadow: "none", padding: 0 }}
            contentArrowStyle={{ display: "none" }}
            textClassName="!rounded-2xl !border !border-common-100 !bg-white !p-6 !shadow-leaf dark:!border-gray-800 dark:!bg-gray-900"
            date={item.date}
            dateClassName="!font-semibold !text-common-700 dark:!text-common-300"
            iconStyle={{
              background: iconColors[index % iconColors.length],
              color: "#fff",
              boxShadow: "0 0 0 4px #DDEFE0",
            }}
            icon={item.icon}
          >
            <h3 className="vertical-timeline-element-title font-display text-xl font-semibold text-common-900 dark:text-common-50">
              {item.title}
            </h3>
            <h4 className="vertical-timeline-element-subtitle mt-1 text-sm font-semibold text-common-600 dark:text-common-400">
              {item.subtitle}
            </h4>
            <p className="!text-sm !font-normal leading-relaxed text-gray-600 dark:text-gray-400">
              {item.description}
            </p>
          </VerticalTimelineElement>
        ))}
        <VerticalTimelineElement
          iconStyle={{ background: "#76C893", color: "#0C2215", boxShadow: "0 0 0 4px #DDEFE0" }}
          icon={<Sprout />}
        />
      </VerticalTimeline>
    </div>
  );
};

export default AboutTimeLine;
