import { Calendar, ExternalLink, MapPin } from 'lucide-react';

const categoryColors = {
  Placement: 'badge-primary',
  Workshop: 'badge-success',
  Cultural: 'badge-warning',
  Technical: 'badge-info',
  Sports: 'badge-success',
  Other: 'badge-danger',
};

const EventCard = ({ event }) => {
  const eventDate = new Date(event.date);
  const isUpcoming = eventDate >= new Date();

  return (
    <div className="card-hover group flex flex-col h-full">
      {/* Poster */}
      <div className="h-44 rounded-lg overflow-hidden bg-surface-100 mb-4 flex-shrink-0">
        {event.poster ? (
          <img
            src={event.poster}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full gradient-bg flex items-center justify-center">
            <Calendar size={40} className="text-white opacity-50" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className={`badge ${categoryColors[event.category] || 'badge-primary'}`}>
            {event.category}
          </span>
          <span className={`text-xs font-medium ${isUpcoming ? 'text-emerald-600' : 'text-slate-400'}`}>
            {isUpcoming ? '● Upcoming' : '● Past'}
          </span>
        </div>

        <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">{event.title}</h3>
        <p className="text-muted line-clamp-2 flex-1 mb-4">{event.description}</p>

        <div className="space-y-1.5 text-xs text-slate-500 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} />
            {eventDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
          {event.venue && (
            <div className="flex items-center gap-1.5">
              <MapPin size={13} />
              {event.venue}
            </div>
          )}
        </div>

        {event.registrationLink && (
          <a
            href={event.registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink size={14} />
            Register Now
          </a>
        )}
      </div>
    </div>
  );
};

export default EventCard;
