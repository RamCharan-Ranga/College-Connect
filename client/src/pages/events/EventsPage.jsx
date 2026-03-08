import { useState, useEffect } from 'react';
import { Calendar, MapPin, ExternalLink, Search } from 'lucide-react';
import { eventsApi } from '../../services/api/events';
import Spinner from '../../components/ui/Spinner';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchEvents();
  }, [filter]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const params = filter !== 'All' ? { category: filter } : {};
      const { data } = await eventsApi.getAllEvents(params);
      if (data.success) {
        // Only show active/upcoming events to students
        setEvents(data.data.filter(e => e.isActive));
      }
    } catch (error) {
      console.error('Failed to fetch events', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop', 'Placement', 'Other'];

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Campus Events</h1>
        <p className="text-indigo-100 max-w-xl">Discover and participate in technical symposiums, workshops, cultural fests, and sports meets happening around BVRIT.</p>
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === c
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-surface-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
           <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
           <input type="text" placeholder="Search events..." className="input pl-9 h-10 w-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {events.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-white rounded-2xl border border-dashed border-surface-300">
             <Calendar size={48} className="mx-auto text-slate-300 mb-4" />
             <h3 className="text-lg font-semibold text-slate-900">No events found</h3>
             <p className="text-slate-500">There are currently no active {filter !== 'All' ? filter.toLowerCase() : ''} events.</p>
          </div>
        ) : events.map((event) => (
          <div key={event._id} className="card p-0 overflow-hidden flex flex-col hover:shadow-lg transition-shadow group">
            <div className="h-32 bg-gradient-to-r from-indigo-100 to-purple-50 flex items-center justify-center p-6 border-b border-surface-100 relative overflow-hidden">
               <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-indigo-700 shadow-sm">
                 {event.category}
               </div>
               <h3 className="text-xl font-bold text-slate-900 text-center relative z-10 group-hover:scale-105 transition-transform">{event.title}</h3>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-1">{event.description}</p>
              
              <div className="space-y-2 mb-6">
                 <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar size={16} className="text-primary-500" />
                    <span className="font-medium">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}</span>
                 </div>
                 <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin size={16} className="text-red-500" />
                    <span>{event.venue || 'BVRIT Campus'}</span>
                 </div>
              </div>

              {event.registrationLink ? (
                <a 
                  href={event.registrationLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  Register Now <ExternalLink size={16} />
                </a>
              ) : (
                <button disabled className="btn-secondary w-full opacity-50 cursor-not-allowed">
                  Registration Closed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsPage;
