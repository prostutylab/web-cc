"use client";

import { useState, useEffect } from "react";

interface CountdownTimerProps {
  targetDate: string; // Event start date
  endDate: string; // Event end date
  title?: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer({
  targetDate,
  endDate,
  title = "The countdown to BUP Career and Education Fest 2025 is on!",
  description = "As one of the most awaited events at BUP, it offers a valuable chance to connect with 35+ renowned organizations through walk-in interviews, seminars, and meaningful interactions.With just a few days to go, the stage is set for you to explore what’s out there, and take a step closer to what’s next!",
  buttonText = "Register",
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [eventStatus, setEventStatus] = useState<
    "upcoming" | "ongoing" | "finished"
  >("upcoming");

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const startDate = new Date(targetDate);
      const eventEndDate = new Date(endDate);

      // Check if event is ongoing
      if (now >= startDate && now <= eventEndDate) {
        setEventStatus("ongoing");
        const difference = +eventEndDate - +now;
        if (difference > 0) {
          setTimeLeft({
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
          });
        }
      }
      // Check if event is finished
      else if (now > eventEndDate) {
        setEventStatus("finished");
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
      // Event is upcoming
      else {
        setEventStatus("upcoming");
        const difference = +startDate - +now;
        if (difference > 0) {
          setTimeLeft({
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
          });
        }
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate, endDate]);

  const getDisplayContent = () => {
    switch (eventStatus) {
      case "ongoing":
        return {
          title: "EVENT IS LIVE NOW!",
          description:
            "The BUP Career & Education Fest is currently ongoing. Don't miss out on the remaining opportunities!",
          buttonText: "Join Now",
          countdownLabel: "Event ends in:",
          showCountdown: true,
        };
      case "finished":
        return {
          title: "THANK YOU FOR YOUR INTEREST!",
          description:
            "The BUP Career & Education Fest 2025 has concluded successfully. We'll be back next year with even more exciting opportunities. Stay tuned for updates!",
          buttonText: "Stay Updated",
          countdownLabel: "",
          showCountdown: false,
        };
      default:
        return {
          title,
          description,
          buttonText,
          countdownLabel: "Event starts in: 23 June, 2025",
          showCountdown: true,
        };
    }
  };

  const content = getDisplayContent();

  return (
    <div
      className={`rounded-2xl p-8 lg:p-12 text-white shadow-2xl mx-auto ${
        eventStatus === "ongoing"
          ? "bg-gradient-to-br from-green-500 via-green-600 to-green-700"
          : eventStatus === "finished"
          ? "bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800"
          : "bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700"
      }`}
    >
      {/* Header Section */}
      <div className="mb-8">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
          {content.title}
        </h2>
        <p className="text-white/90 text-lg leading-relaxed ">
          {content.description}
        </p>
      </div>

      {/* Content Section */}
      <div
        className={`flex flex-col ${
          content.showCountdown ? "lg:flex-row" : ""
        } items-center justify-center gap-8`}
      >
        {/* Countdown Display */}
        {content.showCountdown && (
          <div className="">
            <div className="text-center mb-4">
              <p className="text-white/80 text-xl font-medium">
                {content.countdownLabel}
              </p>
            </div>
            <div className="grid gap-4 lg:gap-6 grid-cols-2 sm:grid-cols-4">
              <div className="text-center">
                <div className="bg-black/20 backdrop-blur-sm rounded-xl px-4 py-6 lg:px-6 lg:py-8 min-w-[80px] lg:min-w-[100px]">
                  <div className="text-4xl lg:text-5xl xl:text-8xl font-bold tabular-nums">
                    {timeLeft.days.toString().padStart(2, "0")}
                  </div>
                </div>
                <div className="text-white/70 text-sm lg:text-xl mt-2 font-medium">
                  Days
                </div>
              </div>

              <div className="text-center">
                <div className="bg-black/20 backdrop-blur-sm rounded-xl px-4 py-6 lg:px-6 lg:py-8 min-w-[80px] lg:min-w-[100px]">
                  <div className="text-4xl lg:text-5xl xl:text-8xl  font-bold tabular-nums">
                    {timeLeft.hours.toString().padStart(2, "0")}
                  </div>
                </div>
                <div className="text-white/70 text-sm lg:text-xl mt-2 font-medium">
                  Hours
                </div>
              </div>

              <div className="text-center">
                <div className="bg-black/20 backdrop-blur-sm rounded-xl px-4 py-6 lg:px-6 lg:py-8 min-w-[80px] lg:min-w-[100px]">
                  <div className="text-4xl lg:text-5xl xl:text-8xl  font-bold tabular-nums">
                    {timeLeft.minutes.toString().padStart(2, "0")}
                  </div>
                </div>
                <div className="text-white/70 text-sm lg:text-xl mt-2 font-medium">
                  Mins
                </div>
              </div>

              <div className="text-center">
                <div className="bg-black/20 backdrop-blur-sm rounded-xl px-4 py-6 lg:px-6 lg:py-8 min-w-[80px] lg:min-w-[100px]">
                  <div className="text-4xl lg:text-5xl xl:text-8xl  font-bold tabular-nums">
                    {timeLeft.seconds.toString().padStart(2, "0")}
                  </div>
                </div>
                <div className="text-white/70 text-sm lg:text-xl mt-2 font-medium">
                  Secs
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
