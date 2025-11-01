import { useEffect, useState } from 'react';
import { supabase, Employee } from '../lib/supabase';
import { Star } from 'lucide-react';

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const { data, error } = await supabase
        .from('employees')
        .select('*')
        .order('name');

      if (error) throw error;
      setEmployees(data || []);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto pt-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-4">
            Meet Our Amazing Team
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The talented entertainers who bring joy and magic to every celebration!
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {employees.map((employee) => (
              <div
                key={employee.id}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-1/3 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center p-8">
                    {employee.image_url ? (
                      <img
                        src={employee.image_url}
                        alt={employee.name}
                        className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg"
                      />
                    ) : (
                      <div className="w-40 h-40 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white text-5xl font-bold border-4 border-white shadow-lg">
                        {employee.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="sm:w-2/3 p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {employee.name}
                    </h3>
                    <div className="flex items-center mb-4">
                      <span className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        {employee.role}
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {employee.bio}
                    </p>
                    <div className="flex items-center text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={20} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-500 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Want to Join Our Team?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            We're always looking for passionate entertainers to join the Fun Lizie & Co. family!
          </p>
          <a
            href="mailto:hello@funlizie.com"
            className="inline-block bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-xl shadow-xl hover:bg-pink-50 transform hover:scale-105 transition-all duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
