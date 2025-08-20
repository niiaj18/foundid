import useAuth from "@/utils/useAuth";

function MainComponent() {
  const { signOut } = useAuth();
  
  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">FoundID</h1>
        <p className="text-gray-600 mb-8">Are you sure you want to sign out?</p>
        
        <button
          onClick={handleSignOut}
          className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
        >
          Sign Out
        </button>
        
        <div className="mt-4">
          <a
            href="/"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Cancel
          </a>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;