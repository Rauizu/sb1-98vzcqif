import { useEffect, useState } from 'react';
import { supabase, Service } from '../lib/supabase';
import * as Icons from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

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

  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[iconName];
    return IconComponent ? <IconComponent size={48} className="text-purple-500" /> : <Icons.Star size={48} className="text-purple-500" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto pt-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-4">
            Our Amazing Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our wide range of professional entertainment services to make your party spectacular!
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-8 flex justify-center items-center h-48">
                  {getIcon(service.icon)}
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-3xl font-bold text-purple-600">
                        ${service.price}
                      </span>
                      <span className="text-gray-500 text-sm ml-2">/ 30 min</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-500 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Book Your Party?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Mix and match services to create the perfect entertainment package for your event!
          </p>
          <button
            onClick={() => onNavigate('booking')}
            className="bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-xl shadow-xl hover:bg-pink-50 transform hover:scale-105 transition-all duration-300"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
