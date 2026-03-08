import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Calendar, MapPin, Link as LinkIcon, Search, X } from 'lucide-react';
import { eventsApi } from '../../services/api/events';
import Spinner from '../../components/ui/Spinner';

const DUMMY_EVENTS = [
  { id: 1, title: 'TechFest 2024', date: '2024-04-15', type: 'Technical', location: 'Main Auditorium', description: 'Annual technical symposium.', status: 'Upcoming' },
  { id: 2, title: 'Alumni Meet', date: '2024-05-20', type: 'Networking', location: 'Open Air Theatre', description: 'Connect with BVRIT alumni.', status: 'Upcoming' },
];

const EVENT_TYPES = ['Technical', 'Cultural', 'Sports', 'Workshop', 'Networking', 'Other'];

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  
  // Form State
  const [form, setForm] = useState({ title: '', date: '', category: 'Technical', venue: '', description: '', registrationLink: '' });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const { data } = await eventsApi.getAllEvents();
      if (data.success) setEvents(data.data);
    } catch (error) {
      console.error('Failed to fetch events', error);
      alert('Failed to load events.');
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingEvent(null);
    setForm({ title: '', date: '', category: 'Technical', venue: '', description: '', registrationLink: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (event) => {
    setEditingEvent(event);
    setForm({
      ...event,
      date: new Date(event.date).toISOString().split('T')[0] // Format for input type="date"
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await eventsApi.deleteEvent(id);
        setEvents(events.filter(e => e._id !== id));
      } catch (error) {
        console.error(error);
        alert('Failed to delete event');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingEvent) {
        const { data } = await eventsApi.updateEvent(editingEvent._id, form);
        setEvents(events.map(ev => ev._id === editingEvent._id ? data.data : ev));
      } else {
        const { data } = await eventsApi.createEvent(form);
        setEvents([data.data, ...events]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to save event');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Spinner /></div>;

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Event Management</h2>
          <p className="text-slate-500 text-sm">Create and manage college events, fests, and workshops.</p>
        </div>
        <button onClick={openAddModal} className="btn-primary flex-shrink-0">
          <Plus size={18} /> Add New Event
        </button>
      </div>

      {/* Filters/Search Bar */}
      <div className="card p-4 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search events..." className="input pl-10" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-600">Total Events:</span>
          <span className="badge-primary px-3">{events.length}</span>
        </div>
      </div>

      {/* Events Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-surface-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Event Details</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date & Location</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type / Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200">
              {events.length === 0 ? (
                <tr><td colSpan="4" className="px-6 py-8 text-center text-slate-500">No events found. Click "Add New Event" to create one.</td></tr>
              ) : events.map((event) => (
                <tr key={event._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900">{event.title}</p>
                    <p className="text-sm text-slate-500 truncate max-w-xs">{event.description}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 text-sm text-slate-600">
                      <span className="flex items-center gap-1.5"><Calendar size={14} className="text-slate-400"/> {new Date(event.date).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={14} className="text-slate-400"/> {event.venue || 'BVRIT Campus'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-start gap-2">
                      <span className="badge bg-indigo-50 text-indigo-700">{event.category}</span>
                      <span className={`badge ${!event.isActive ? 'bg-slate-100 text-slate-600' : 'badge-success'}`}>{event.isActive ? 'Active' : 'Inactive'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEditModal(event)} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(event._id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-fade-in">
            <div className="flex items-center justify-between p-6 border-b border-surface-200">
              <h3 className="text-xl font-bold text-slate-900">{editingEvent ? 'Edit Event' : 'Create New Event'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5 col-span-1 md:col-span-2">
                  <label className="label">Event Title *</label>
                  <input type="text" required value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="input" placeholder="e.g. Annual Tech Symposium" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="label">Event Date *</label>
                  <input type="date" required value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} className="input" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="label">Event Category *</label>
                  <select required value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="input">
                    {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="label">Venue *</label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" required value={form.venue} onChange={(e) => setForm({...form, venue: e.target.value})} className="input pl-10" placeholder="e.g. Main Auditorium, Block B" />
                  </div>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="label">Description *</label>
                  <textarea required value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows="3" className="input resize-none" placeholder="Provide event details..."></textarea>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="label">External Registration Link <span className="text-slate-400 font-normal">(Optional)</span></label>
                  <div className="relative">
                    <LinkIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="url" value={form.registrationLink} onChange={(e) => setForm({...form, registrationLink: e.target.value})} className="input pl-10" placeholder="https://forms.gle/..." />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-surface-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary" disabled={submitting}>Cancel</button>
                <button type="submit" className="btn-primary px-8" disabled={submitting}>
                  {submitting ? <Spinner size="sm" /> : editingEvent ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEvents;
