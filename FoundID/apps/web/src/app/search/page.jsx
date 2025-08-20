import { useState, useEffect } from "react";
import {
  Search,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  Check,
} from "lucide-react";

function MainComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [lostIds, setLostIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [markingCollected, setMarkingCollected] = useState(false);

  const searchLostIds = async (search = "") => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/lost-ids?search=${encodeURIComponent(search)}&status=available`,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch lost IDs");
      }
      const data = await response.json();
      setLostIds(data);
    } catch (error) {
      console.error("Error searching lost IDs:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsCollected = async (id) => {
    setMarkingCollected(true);
    try {
      const response = await fetch(`/api/lost-ids/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "collected" }),
      });

      if (!response.ok) {
        throw new Error("Failed to mark as collected");
      }

      // Remove the ID from the current search results
      setLostIds((prev) => prev.filter((item) => item.id !== id));
      setSelectedId(null);

      // Show success message briefly
      alert("ID marked as collected successfully!");
    } catch (error) {
      console.error("Error marking as collected:", error);
      alert("Failed to mark as collected. Please try again.");
    } finally {
      setMarkingCollected(false);
    }
  };

  useEffect(() => {
    searchLostIds();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    searchLostIds(searchTerm);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <a
                href="/"
                className="flex items-center text-blue-600 hover:text-blue-700"
              >
                <ArrowLeft className="mr-2" size={20} />
                <span className="font-medium">Back to Home</span>
              </a>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">FoundID</h1>
            <div className="flex items-center space-x-4">
              <a
                href="/report"
                className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium"
              >
                Report Found ID
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Search for Your Student ID
          </h1>
          <p className="text-gray-600 text-lg">
            Enter your student ID number, name, or faculty to find your lost ID
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by student ID, name, or faculty..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="grid gap-6">
          {lostIds.length === 0 && !loading && (
            <div className="text-center py-12">
              <Search className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No results found
              </h3>
              <p className="text-gray-600">
                {searchTerm
                  ? "Try a different search term"
                  : "No lost IDs have been reported yet"}
              </p>
            </div>
          )}

          {lostIds.map((lostId) => (
            <div
              key={lostId.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedId(lostId)}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {lostId.student_name}
                  </h3>
                  <p className="text-blue-600 font-medium">
                    ID: {lostId.student_id}
                  </p>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Available
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <User className="mr-2" size={16} />
                  <span>{lostId.faculty || "Faculty not specified"}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="mr-2" size={16} />
                  <span>Found at: {lostId.location_found}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="mr-2" size={16} />
                  <span>Found on: {formatDate(lostId.date_found)}</span>
                </div>
                <div className="flex items-center">
                  <User className="mr-2" size={16} />
                  <span>Found by: {lostId.finder_name}</span>
                </div>
              </div>

              {lostId.description && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">{lostId.description}</p>
                </div>
              )}

              <div className="mt-4">
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                  Click to view contact details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Modal */}
      {selectedId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-gray-900">
                Contact Finder
              </h3>
              <button
                onClick={() => setSelectedId(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="mb-4">
              <h4 className="font-medium text-gray-900 mb-2">
                {selectedId.student_name}
              </h4>
              <p className="text-blue-600 font-medium mb-4">
                ID: {selectedId.student_id}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center">
                <User className="mr-3 text-gray-400" size={20} />
                <div>
                  <p className="font-medium text-gray-900">
                    {selectedId.finder_name}
                  </p>
                  <p className="text-sm text-gray-600">Finder</p>
                </div>
              </div>

              {selectedId.finder_email && (
                <div className="flex items-center">
                  <Mail className="mr-3 text-gray-400" size={20} />
                  <div>
                    <a
                      href={`mailto:${selectedId.finder_email}`}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      {selectedId.finder_email}
                    </a>
                    <p className="text-sm text-gray-600">Email</p>
                  </div>
                </div>
              )}

              {selectedId.finder_phone && (
                <div className="flex items-center">
                  <Phone className="mr-3 text-gray-400" size={20} />
                  <div>
                    <a
                      href={`tel:${selectedId.finder_phone}`}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      {selectedId.finder_phone}
                    </a>
                    <p className="text-sm text-gray-600">Phone</p>
                  </div>
                </div>
              )}

              <div className="flex items-center">
                <MapPin className="mr-3 text-gray-400" size={20} />
                <div>
                  <p className="text-gray-900">{selectedId.location_found}</p>
                  <p className="text-sm text-gray-600">Location found</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              {selectedId.finder_email && (
                <a
                  href={`mailto:${selectedId.finder_email}?subject=Found Student ID - ${selectedId.student_id}&body=Hi ${selectedId.finder_name}, I believe you found my student ID (${selectedId.student_id}). Could we arrange a time to meet so I can collect it? Thank you!`}
                  className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-blue-700"
                >
                  Send Email
                </a>
              )}
              {selectedId.finder_phone && (
                <a
                  href={`tel:${selectedId.finder_phone}`}
                  className="flex-1 bg-green-600 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-green-700"
                >
                  Call
                </a>
              )}
            </div>

            <div className="mt-4">
              <button
                onClick={() => markAsCollected(selectedId.id)}
                disabled={markingCollected}
                className="w-full bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700 disabled:opacity-50 flex items-center justify-center"
              >
                {markingCollected ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Marking as Collected...
                  </>
                ) : (
                  <>
                    <Check className="mr-2" size={16} />
                    Mark as Collected
                  </>
                )}
              </button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Only click this if you have successfully collected your ID
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MainComponent;
