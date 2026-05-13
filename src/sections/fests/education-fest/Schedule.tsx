"use client";

import { useState } from "react";
import { Calendar, MapPin, Clock } from "lucide-react";

interface ScheduleEvent {
  time: string;
  title: string;
  venue?: string;
  highlight?: boolean;
}

interface ScheduleDay {
  id: string;
  day: string;
  date: string;
  fullDate: string;
  events: ScheduleEvent[];
}

const scheduleData: ScheduleDay[] = [
  {
    id: "day1",
    day: "Day 1",
    date: "17 May",
    fullDate: "Sunday, 17 May 2026",
    events: [
      {
        time: "8:30 – 9:30 AM",
        title: "Arrival of Companies",
        venue: "BUP Premises",
      },
      {
        time: "9:30 – 10:15 AM",
        title: "Inauguration & Booth Visit",
        venue: "Shadhinota Auditorium",
        highlight: true,
      },
      {
        time: "10:25 – 10:40 AM",
        title: "Opening Ceremony — Introduction, Club Activities Video & GS Speech",
        venue: "Shadhinota Auditorium, 3rd Floor",
      },
      {
        time: "10:45 AM – 1:15 PM",
        title: "Seminar: Navigating Uncertainty – Bangladesh's Job Market Amid Global Conflict",
        venue: "Shadhinota Auditorium",
        highlight: true,
      },
      {
        time: "1:15 – 2:30 PM",
        title: "Prayer & Lunch Break",
        venue: "BUP Premises",
      },
      {
        time: "2:30 – 3:30 PM",
        title: "Presentation 1 — Inside the Industry (MetLife Bangladesh)",
        venue: "Shadhinota Auditorium",
        highlight: true,
      },
      {
        time: "3:30 – 5:15 PM",
        title: "Booth Visit & Closing",
        venue: "BUP Premises",
      },
    ],
  },
  {
    id: "day2",
    day: "Day 2",
    date: "18 May",
    fullDate: "Monday, 18 May 2026",
    events: [
      {
        time: "8:30 – 9:30 AM",
        title: "Arrival of Companies",
        venue: "BUP Premises",
      },
      {
        time: "9:30 – 10:00 AM",
        title: "Breakfast & Snacks Break",
        venue: "Respective Booths",
      },
      {
        time: "10:00 – 11:00 AM",
        title: "Presentation 2 — AI & TeleCom Skills (Robi)",
        venue: "Shadhinota Auditorium",
        highlight: true,
      },
      {
        time: "12:00 – 1:00 PM",
        title: "Presentation 3 — Marico Bangladesh",
        venue: "Bijoy Auditorium",
        highlight: true,
      },
      {
        time: "12:30 – 1:30 PM",
        title: "Lunch Break",
        venue: "Shadhinota Auditorium, 3rd Floor",
      },
      {
        time: "1:30 – 3:30 PM",
        title: "Presentation 4 — Meet The CEO (City Bank)",
        venue: "Shadhinota Auditorium",
        highlight: true,
      },
      {
        time: "3:30 – 5:15 PM",
        title: "Booth Visit & Closing",
        venue: "BUP Premises",
      },
    ],
  },
  {
    id: "day3",
    day: "Day 3",
    date: "21 May",
    fullDate: "Thursday, 21 May 2026",
    events: [
      {
        time: "10:45 – 11:00 AM",
        title: "Guest Arrival",
        venue: "Shadhinota Auditorium",
      },
      {
        time: "11:00 AM",
        title: "Chief Guest Arrival — Honorable Vice Chancellor",
        venue: "Shadhinota Auditorium",
        highlight: true,
      },
      {
        time: "11:00 – 11:05 AM",
        title: "Introduction by Hosts",
      },
      {
        time: "11:05 – 11:10 AM",
        title: "Introductory Video — BUP Career Club & Career Fest",
      },
      {
        time: "11:10 – 11:15 AM",
        title: "Speech by Club President",
      },
      {
        time: "11:15 – 11:20 AM",
        title: "Speech by Club Moderator",
      },
      {
        time: "11:20 – 11:30 AM",
        title: "Speech by Club Advisor (Chairman)",
      },
      {
        time: "11:30 – 11:40 AM",
        title: "Speech by Chief Guest — Honorable Vice Chancellor",
        highlight: true,
      },
      {
        time: "11:40 AM – 12:25 PM",
        title: "Crest Handover to Participating Companies",
        highlight: true,
      },
      {
        time: "12:25 – 12:30 PM",
        title: "Photoshoot",
      },
      {
        time: "12:45 – 2:00 PM",
        title: "Official Guest Lunch",
        venue: "Bijoy Auditorium",
      },
    ],
  },
];

export default function ScheduleSection() {
  const [selectedDay, setSelectedDay] = useState("day1");

  const current = scheduleData.find((d) => d.id === selectedDay) ?? scheduleData[0];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-[#E8F1FF] to-[#C7DFFF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12 lg:mb-16">
          <div className="flex-1 h-1 bg-gray-800 hidden sm:block" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-bold text-gray-800 font-heading">
            SCHEDULE OF THE EVENT
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Day Tabs */}
          <div className="lg:col-span-4 space-y-4">
            {scheduleData.map((day) => (
              <button
                key={day.id}
                onClick={() => setSelectedDay(day.id)}
                className={`w-full text-left p-5 rounded-xl transition-all duration-300 ${
                  selectedDay === day.id
                    ? "bg-white shadow-xl border-l-4 border-blue-600"
                    : "bg-white/60 hover:bg-white hover:shadow-md"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2.5 rounded-lg ${
                      selectedDay === day.id ? "bg-blue-100" : "bg-gray-100"
                    }`}
                  >
                    <Calendar
                      className={`h-5 w-5 ${
                        selectedDay === day.id ? "text-blue-600" : "text-gray-500"
                      }`}
                    />
                  </div>
                  <div>
                    <div
                      className={`font-bold ${
                        selectedDay === day.id ? "text-blue-700" : "text-gray-700"
                      }`}
                    >
                      {day.day}
                    </div>
                    <div className="text-gray-500 text-sm">{day.fullDate}</div>
                  </div>
                </div>
              </button>
            ))}

            {/* Venue Info */}
            <div className="bg-[#020C2B] rounded-xl p-5 text-white mt-6">
              <h4 className="font-bold text-blue-400 mb-3 text-sm uppercase tracking-wider">
                Venues
              </h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Shadhinota Auditorium</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Bijoy Auditorium</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>BUP Premises</span>
                </div>
              </div>
            </div>
          </div>

          {/* Events List */}
          <div className="lg:col-span-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-700">{current.fullDate}</h3>
            </div>
            <div className="space-y-3">
              {current.events.map((event, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-5 shadow-sm transition-all duration-300 hover:shadow-md ${
                    event.highlight
                      ? "bg-white border-l-4 border-blue-600"
                      : "bg-white/70"
                  }`}
                >
                  <div className="flex flex-wrap items-start gap-3">
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <Clock className="w-3.5 h-3.5 text-blue-500" />
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          event.highlight
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {event.time}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`font-semibold text-sm leading-snug ${
                          event.highlight ? "text-gray-900" : "text-gray-700"
                        }`}
                      >
                        {event.title}
                      </p>
                      {event.venue && (
                        <div className="flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-400 text-xs">
                            {event.venue}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
