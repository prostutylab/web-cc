"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";

interface Event {
  time: string;
  title: string;
  description?: string;
}

interface ScheduleDay {
  id: string;
  day: string;
  date: string;
  events: Event[];
}

const scheduleData: ScheduleDay[] = [
  {
    id: "day1",
    day: "Day 1",
    date: "23 June",
    events: [
      {
        time: "9:30 AM",
        title: "Inauguration",
        description:
          "The organizing team will warmly welcome all invited companies and guests, marking the beginning of three days filled with insightful conversations and professional growth.",
      },
      {
        time: "10:00-12:30 AM",
        title:
          "Panel Discussion on Emerging Industries Vis-à-vis Future Career Opportunities",
        description:
          "Industry leaders will share perspectives on emerging industries and strategies for navigating future career opportunities in a changing landscape",
      },
      {
        time: "2:00-3:00 PM",
        title: "Meet the CEO — Live at BUP Career and Education Fest 2025",
        description:
          "Gain firsthand insights from Mashrur Arefin, Managing Director & CEO of City Bank, on their flagship MTO program and leadership journey.",
      },
    ],
  },
  {
    id: "day2",
    day: "Day 2",
    date: "24 June",
    events: [
      {
        time: "10:30-11:30 AM",
        title: "Session with Mentors' Education Limited",
        description:
          "Connect with Sanju Ahmed, Senior IELTS Instructor at Mentors, as he shares winning strategies to help you approach IELTS with confidence and clarity.",
      },
      {
        time: "12:00-1:00 PM",
        title: "Session with bKash",
        description:
          "Step into the future of fintech with Ali Ahmmed, CCO of bKash, and discover how bKash is leading the change through transformative innovation.",
      },
      {
        time: "2:00-3:30 PM",
        title: "Session with Mentors'",
        description:
          "Join an engaging session with Almas Khondoker, General Manager at Mentors' Study Abroad, where his expert guidance will help you turn your global academic aspirations into reality.",
      },
      {
        time: "4:00-5:00 PM",
        title: "Session with Marico",
        description:
          "Gain expert guidance on launching your career and building a global footprint, as K M Sabbir Ahmed, Director – Human Resources of Marico shares strategies for thriving in the professional world.",
      },
    ],
  },
  {
    id: "day3",
    day: "Day 3",
    date: "25 June",
    events: [
      {
        time: "11:00 - 12:30 PM",
        title: "Closing Ceremony",
        description:
          "The fest will conclude with words of gratitude, recognition of the participating companies, and a celebration of shared achievements through the crest giving ceremony.",
      },
    ],
  },
];

export default function ScheduleSection() {
  const [selectedDay, setSelectedDay] = useState<string>("day1");

  const currentSchedule =
    scheduleData.find((day) => day.id === selectedDay) || scheduleData[0];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-[#E2F0FF] to-[#B8DAFF">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12 lg:mb-16">
          <div className="flex-1 h-1 bg-gray-800"></div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-bold text-gray-800">
            SCHEDULE OF THE EVENT
          </h2>
        </div>

        {/* Schedule Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Side - Date Selection */}
          <div className="lg:col-span-4">
            <div className="space-y-4">
              {scheduleData.map((day) => (
                <button
                  key={day.id}
                  onClick={() => setSelectedDay(day.id)}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                    selectedDay === day.id
                      ? "bg-white shadow-lg"
                      : "bg-white/70 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        selectedDay === day.id ? "bg-blue-100" : "bg-gray-100"
                      }`}
                    >
                      <Calendar
                        className={`h-5 w-5 ${
                          selectedDay === day.id
                            ? "text-blue-600"
                            : "text-gray-600"
                        }`}
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">
                        {day.day}
                      </div>
                      <div className="text-gray-600 text-sm">{day.date}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Events Display */}
          <div className="lg:col-span-8">
            <div className="space-y-4">
              {currentSchedule.events.map((event, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="mb-3">
                    <div className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                      {event.time}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
