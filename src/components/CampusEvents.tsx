import { campusEvents } from "../data";
import { Calendar, Clock, MapPin, Tag } from "lucide-react";

export default function CampusEvents() {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Academic":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Cultural":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "Sports":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Student Life":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      default:
        return "bg-neutral-50 text-neutral-700 border-neutral-200";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-sm overflow-hidden p-6 space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-serif font-bold text-pup-maroon-dark">Campus Events Feed</h2>
        <p className="text-neutral-500 text-sm">
          Keep track of active seminars, academic convocations, sports tournaments, and cultural performances.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campusEvents.map((ev) => (
          <div
            key={ev.id}
            className="border border-neutral-100 hover:border-pup-maroon/25 hover:shadow-md bg-neutral-50/30 p-5 rounded-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${getCategoryColor(ev.category)}`}>
                  {ev.category}
                </span>
                <span className="text-neutral-400 font-mono text-[10px]">PUP-EVENT-{ev.id.split("-")[1]}</span>
              </div>

              <h3 className="font-serif font-bold text-neutral-800 text-lg leading-snug">
                {ev.title}
              </h3>

              <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                {ev.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-100 space-y-1.5 text-xs text-neutral-500">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-pup-maroon/70" />
                <span className="font-medium text-neutral-700">{ev.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-neutral-400" />
                <span>{ev.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <span className="italic">{ev.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
