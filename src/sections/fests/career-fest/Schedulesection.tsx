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
        time: "9:00 AM",
        title: "Inauguration",
        description:
          "BUP Career and Education Fest 2025 will commence with a formal inauguration ceremony, graced by Dr. Wahiduddin Mahmud, Planning Advisor to the Interim Government of Bangladesh, as the Chief Guest. ",
      },
      {
        time: "10:00-12:00 AM",
        title:
          "Panel Discussion on Emerging Industries Vis-à-vis Future Career Opportunities: Preparing for Tomorrow’s Workplace",
        description:
          "Distinguished industry experts will engage in a comprehensive discussion focusing on current market trends and emerging career opportunities across various sectors.",
      },
      {
        time: "12:15 PM",
        title: "Photo Session",
      },
      {
        time: "1:00-2:00 PM",
        title: "Prayer and lunch break ",
      },
      {
        time: "2:00-3:00 PM",
        title: "Meet the CEO",
        description:
          "City Bank is partnering with BUP Career Club to bring you an exclusive live session featuring Mashrur Arefin, Managing Director & CEO of City Bank. Join us as he shares his personal journey, leadership lessons, and his vision for the future of banking in today’s fast-evolving digital landscape. \n This session will also provide insights into the City Bank's Management Trainee Officer offering a unique opportunity for aspiring young professionals.",
      },
      {
        time: "5:15 PM",
        title: "Booth Closing",
      },
    ],
  },
  {
    id: "day2",
    day: "Day 2",
    date: "24 June",
    events: [
      {
        time: "11:00-12:00 PM",
        title: "Mentors' Study abroad session one",
      },
      {
        time: "12:00-1:00 PM",
        title: "bKash Session",
      },
      {
        time: "1:00-2:30 PM",
        title: "Prayer and lunch break",
      },
      {
        time: "2:30-3:30 PM",
        title: "Mentors' Study abroad session two",
      },
      {
        time: "4:00-5:00 PM",
        title: "Marico session",
      },
    ],
  },
  {
    id: "day3",
    day: "Day 3",
    date: "25 June",
    events: [
      {
        time: "11:00",
        title: "Arrival of the Guests",
      },
      {
        time: "12:00 PM",
        title: "Closing Remarks",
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
