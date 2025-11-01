import { useEffect, useState } from 'react';
import { supabase, Service, Booking } from '../lib/supabase';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, Check, ChevronDown } from 'lucide-react';

interface BookingProps {
  onNavigate: (page: string) => void;
}

export default function BookingPage({ onNavigate }: BookingProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    client_name: '',
    client_email: '',
    client_phone: '',
    booking_date: '',
    start_time: '',
    duration_minutes: 30,
    notes: '',
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('name');

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculateTotal = () => {
    const slots = formData.duration_minutes / 30;
    return selectedServices.reduce((total, serviceId) => {
      const service = services.find((s) => s.id === serviceId);
      return total + (service ? service.price * slots : 0);
    }, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const booking: Booking = {
        ...formData,
        services: selectedServices,
      };

      const { error } = await supabase.from('bookings').insert([booking]);

      if (error) throw error;

      setSuccess(true);
      setTimeout(() => {
        onNavigate('home');
      }, 3000);
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const timeSlots = [];
  for (let hour = 9; hour <= 20; hour++) {
    for (let min = 0; min < 60; min += 30) {
      const time = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
      timeSlots.push(time);
    }
  }

  const durationOptions = [30, 60, 90, 120, 150, 180, 210, 240];

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl text-center">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={60} className="text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
          <p className="text-xl text-gray-600 mb-8">
            Thank you for choosing Fun Lizie & Co.! We've received your booking request and will contact you shortly to confirm the details.
          </p>
          <p className="text-gray-500">Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto pt-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-4">
            Book Your Party
          </h1>
          <p className="text-xl text-gray-600">
            Fill out the form below and let's make your celebration unforgettable!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
          <div className="space-y-6">
            <div>
              <label className="flex items-center text-gray-700 font-semibold mb-2">
                <User size={20} className="mr-2 text-purple-500" />
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.client_name}
                onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                placeholder="John Doe"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-gray-700 font-semibold mb-2">
                  <Mail size={20} className="mr-2 text-purple-500" />
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.client_email}
                  onChange={(e) => setFormData({ ...formData, client_email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="flex items-center text-gray-700 font-semibold mb-2">
                  <Phone size={20} className="mr-2 text-purple-500" />
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.client_phone}
                  onChange={(e) => setFormData({ ...formData, client_phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-gray-700 font-semibold mb-2">
                  <Calendar size={20} className="mr-2 text-purple-500" />
                  Party Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.booking_date}
                  onChange={(e) => setFormData({ ...formData, booking_date: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                />
              </div>

              <div>
                <label className="flex items-center text-gray-700 font-semibold mb-2">
                  <Clock size={20} className="mr-2 text-purple-500" />
                  Start Time *
                </label>
                <select
                  required
                  value={formData.start_time}
                  onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                >
                  <option value="">Select time</option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="flex items-center text-gray-700 font-semibold mb-2">
                <Clock size={20} className="mr-2 text-purple-500" />
                Duration *
              </label>
              <select
                required
                value={formData.duration_minutes}
                onChange={(e) => setFormData({ ...formData, duration_minutes: Number(e.target.value) })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
              >
                {durationOptions.map((duration) => (
                  <option key={duration} value={duration}>
                    {duration / 60 < 1 ? `${duration} minutes` : `${duration / 60} hour${duration > 60 ? 's' : ''}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center text-gray-700 font-semibold mb-2">
                <ChevronDown size={20} className="mr-2 text-purple-500" />
                Select Services * (Multi-select)
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowServiceDropdown(!showServiceDropdown)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none text-left flex justify-between items-center"
                >
                  <span className="text-gray-700">
                    {selectedServices.length === 0
                      ? 'Choose services...'
                      : `${selectedServices.length} service${selectedServices.length > 1 ? 's' : ''} selected`}
                  </span>
                  <ChevronDown size={20} className="text-gray-400" />
                </button>

                {showServiceDropdown && (
                  <div className="absolute z-10 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-2xl max-h-80 overflow-y-auto">
                    {services.map((service) => (
                      <label
                        key={service.id}
                        className="flex items-center px-4 py-3 hover:bg-purple-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                      >
                        <input
                          type="checkbox"
                          checked={selectedServices.includes(service.id)}
                          onChange={() => toggleService(service.id)}
                          className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 mr-3"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">{service.name}</div>
                          <div className="text-sm text-gray-600">${service.price} per 30 min</div>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </div>
              {selectedServices.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedServices.map((serviceId) => {
                    const service = services.find((s) => s.id === serviceId);
                    return service ? (
                      <span
                        key={serviceId}
                        className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {service.name}
                      </span>
                    ) : null;
                  })}
                </div>
              )}
            </div>

            <div>
              <label className="flex items-center text-gray-700 font-semibold mb-2">
                <MessageSquare size={20} className="mr-2 text-purple-500" />
                Additional Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none resize-none"
                placeholder="Any special requests or details we should know?"
              />
            </div>

            {selectedServices.length > 0 && (
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-700">Estimated Total:</span>
                  <span className="text-3xl font-bold text-purple-600">${calculateTotal().toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Based on {formData.duration_minutes / 60} hour{formData.duration_minutes > 60 ? 's' : ''} and {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || selectedServices.length === 0}
              className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-500 text-white py-4 rounded-xl font-bold text-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
