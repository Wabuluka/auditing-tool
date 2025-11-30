import { useNavigate } from "react-router-dom";
import { ArrowRight, Home, Search } from "lucide-react";
import { Button } from "../../components/ui/button";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8 sm:mb-12">
          <div className="relative inline-block">
            {/* Large 404 Text */}
            <h1 className="text-6xl sm:text-8xl lg:text-9xl font-bold text-[#103a63]/20 select-none">
              404
            </h1>
          </div>
        </div>

        {/* Error Message */}
        <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Page Not Found
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Sorry, we couldn't find the page you're looking for. The page may have been moved, 
            deleted, or the URL might be incorrect.
          </p>
        </div>

        {/* Suggested Actions */}
        <div className="bg-white rounded-2xl shadow-lg border p-6 sm:p-8 mb-8 sm:mb-12 max-w-2xl mx-auto">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-6">
            What would you like to do?
          </h3>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="w-10 h-10 bg-[#103a63]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Home className="h-5 w-5 text-[#103a63]" />
              </div>
              <div className="text-left">
                <h4 className="font-medium text-gray-900 mb-1">Go Home</h4>
                <p className="text-sm text-gray-600">Return to our homepage and start fresh</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="w-10 h-10 bg-[#103a63]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Search className="h-5 w-5 text-[#103a63]" />
              </div>
              <div className="text-left">
                <h4 className="font-medium text-gray-900 mb-1">Browse Features</h4>
                <p className="text-sm text-gray-600">Explore our audit platform capabilities</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
          <Button 
            size="lg" 
            className="bg-[#103a63] hover:bg-[#103a63]/90 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 text-base w-full sm:w-auto"
            onClick={() => navigate('/')}
          >
            <Home className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            Back to Home
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="border-[#103a63] text-[#103a63] hover:bg-[#103a63] hover:text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 text-base w-full sm:w-auto"
            onClick={() => navigate(-1)}
          >
            Go Back
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 rotate-180" />
          </Button>
        </div>

        {/* Help Text */}
        <div className="mt-8 sm:mt-12">
          <p className="text-sm text-gray-500">
            Still having trouble? {" "}
            <button 
              onClick={() => navigate('/#contact')}
              className="text-[#103a63] hover:underline font-medium"
            >
              Contact our support team
            </button>
            {" "} for assistance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;