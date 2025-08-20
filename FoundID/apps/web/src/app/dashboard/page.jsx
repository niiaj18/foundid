import { useState, useEffect } from "react";
import { Search, Plus, ArrowLeft, Calendar, MapPin, User, Mail, Phone } from "lucide-react";
import useUser from "@/utils/useUser";

function MainComponent() {
  const { data: user, loading: userLoading } = useUser();
  const [myReports, setMyReports] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchMyReports();
    }
  }, [user]);

  const fetchMyReports = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/lost-ids');
      if (!response.ok) {
        throw new Error('Failed to fetch reports');
      }
      const data = await response.json();
      // Filter reports by current user (this would be better done on the backend)
      setMyReports(data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <a href="/" className="flex items-center text-blue-600 hover:text-blue-700">
                  <ArrowLeft className="mr-2" size={20} />
                  <span className="font-medium">Back to Home</span>
                </a>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">FoundID</h1>
            </div>
          </div>
        </nav>

        <div className="max-w-md mx-auto px-4 py-16">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Sign In Required</h2>
            <p className="text-gray-600 mb-6">
              You need to sign in to view your dashboard.
            </p>
            <div className="space-y-3">
              <a
                href="/account/signin"
                className="block w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700"
              >
                Sign In
              </a>
              <a
                href="/account/signup"
                className="block w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200"
              >
                Create Account
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <a href="/" className="flex items-center text-blue-600 hover:text-blue-700">
                <ArrowLeft className="mr-2" size={20} />
                <span className="font-medium">Back to Home</span>
              </a>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">FoundID</h1>
            <div className="flex items-center space-x-4">
              <a
                href="/search"
                className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium"
              >
                Search IDs
              </a>
              <a
                href="/report"
                className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium"
              >
                Report Found ID
              </a>
              <a
                href="/account/logout"
                className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium"
              >
                Sign Out
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user.email}!</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <a
            href="/search"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center">
              <div className="bg-blue-100 rounded-full p-3 mr-4">
                <Search className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Search for Your ID</h3>
                <p className="text-gray-600">Find your lost student ID in our database</p>
              </div>
            </div>
          </a>

          <a
            href="/report"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center">
              <div className="bg-green-100 rounded-full p-3 mr-4">
                <Plus className="text-green-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Report Found ID</h3>
                <p className="text-gray-600">Help someone get their ID back</p>
              </div>
            </div>
          </a>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Lost ID Reports</h2>
            <p className="text-gray-600">Latest reports from the community</p>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading reports...</p>
              </div>
            ) : myReports.length === 0 ? (
              <div className="text-center py-8">
                <Search className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No reports yet</h3>
                <p className="text-gray-600 mb-4">
                  No lost IDs have been reported yet. Be the first to help!
                </p>
                <a
                  href="/report"
                  className="inline-flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
                >
                  <Plus className="mr-2" size={16} />
                  Report Found ID
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                {myReports.slice(0, 5).map((report) => (
                  <div
                    key={report.id}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{report.student_name}</h4>
                        <p className="text-blue-600 font-medium">ID: {report.student_id}</p>
                      </div>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        {report.status}
                      </span>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="mr-2" size={14} />
                        <span>{report.location_found}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="mr-2" size={14} />
                        <span>{formatDate(report.date_found)}</span>
                      </div>
                      <div className="flex items-center">
                        <User className="mr-2" size={14} />
                        <span>{report.finder_name}</span>
                      </div>
                    </div>

                    {report.description && (
                      <div className="mt-3 p-2 bg-gray-50 rounded text-sm text-gray-700">
                        {report.description}
                      </div>
                    )}
                  </div>
                ))}

                {myReports.length > 5 && (
                  <div className="text-center pt-4">
                    <a
                      href="/search"
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      View all reports →
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{myReports.length}</div>
            <div className="text-gray-600">Total Reports</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {myReports.filter(r => r.status === 'available').length}
            </div>
            <div className="text-gray-600">Available IDs</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {myReports.filter(r => r.status === 'claimed').length}
            </div>
            <div className="text-gray-600">Reunited</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;