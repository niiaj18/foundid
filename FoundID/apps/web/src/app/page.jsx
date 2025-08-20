import { Search, Plus, Shield, Users } from "lucide-react";
import useUser from "@/utils/useUser";

function MainComponent() {
  const { data: user } = useUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">FoundID</h1>
            </div>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <a
                    href="/dashboard"
                    className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Dashboard
                  </a>
                  <a
                    href="/account/logout"
                    className="bg-white/20 text-white hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    Sign Out
                  </a>
                </>
              ) : (
                <>
                  <a
                    href="/account/signin"
                    className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Sign In
                  </a>
                  <a
                    href="/account/signup"
                    className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    Sign Up
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Lost Your Student ID?
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            FoundID helps University of Ghana students report and find lost
            student IDs quickly and easily.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/search"
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg text-lg font-medium inline-flex items-center justify-center"
            >
              <Search className="mr-2" size={20} />
              Search for Your ID
            </a>
            <a
              href="/report"
              className="bg-blue-500 text-white hover:bg-blue-400 px-8 py-4 rounded-lg text-lg font-medium inline-flex items-center justify-center"
            >
              <Plus className="mr-2" size={20} />
              Report Found ID
            </a>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-blue-100 text-lg">
              Simple steps to reunite students with their IDs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Search className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Search</h3>
              <p className="text-blue-100">
                Search our database of found student IDs using your student ID
                number or name.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Plus className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Report</h3>
              <p className="text-blue-100">
                Found someone's ID? Report it to help them get it back quickly.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Connect</h3>
              <p className="text-blue-100">
                Get in touch with the finder to arrange pickup of your student
                ID.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-md border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-blue-100">
              © 2025 FoundID - University of Ghana Student ID Recovery System
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainComponent;
