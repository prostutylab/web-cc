"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";

interface Event {
  time: string;
  title: string;
  description: string;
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
        time: "9:00-10:10 AM",
        title: "Inauguration",
        description:
          "All the invited companies will arrive in the venue and be warmly welcomed by club members",
      },
      {
        time: "10:30-11:30 AM",
        title: "Welcome Address",
        description:
          "Opening ceremony with welcome speeches from university officials and distinguished guests",
      },
      {
        time: "12:00-1:00 PM",
        title: "Networking Session",
        description:
          "Initial networking opportunities for students to connect with company representatives",
      },
    ],
  },
  {
    id: "day2",
    day: "Day 2",
    date: "24 June",
    events: [
      {
        time: "10:00-12:10 PM",
        title: "Panel Discussion",
        description:
          "Industry experts discuss current market trends and future career opportunities in various sectors",
      },
      {
        time: "12:10-3:10 PM",
        title: "Career Talk",
        description:
          "Comprehensive career guidance sessions covering resume building, interview skills, and professional development",
      },
      {
        time: "3:30-5:00 PM",
        title: "Company Presentations",
        description:
          "Individual company presentations showcasing their culture, opportunities, and recruitment processes",
      },
    ],
  },
  {
    id: "day3",
    day: "Day 3",
    date: "25 June",
    events: [
      {
        time: "9:00-12:00 PM",
        title: "Job Fair",
        description:
          "Main job fair event where students can directly interact with recruiters and submit applications",
      },
      {
        time: "2:00-4:00 PM",
        title: "Interview Sessions",
        description:
          "On-spot interview opportunities for selected candidates with participating companies",
      },
      {
        time: "3:10-5:10 PM",
        title: "Closing",
        description:
          "Closing ceremony with appreciation speeches and announcement of selected candidates",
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
