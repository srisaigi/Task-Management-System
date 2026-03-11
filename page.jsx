export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Enterprise Task Management Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Streamline your team's workflow with real-time collaboration and intelligent task management
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/signup"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              Get Started
            </a>
            <a
              href="/login"
              className="px-8 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-semibold"
            >
              Sign In
            </a>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Smart Task Management
            </h3>
            <p className="text-gray-600">
              Organize tasks with custom workflows, priorities, and dependencies
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Real-time Collaboration
            </h3>
            <p className="text-gray-600">
              Work together seamlessly with live updates and instant notifications
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Analytics & Insights
            </h3>
            <p className="text-gray-600">
              Track progress with sprint burndowns and team performance metrics
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-blue-600">10K+</div>
              <p className="text-gray-600 mt-2">Active Users</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600">50K+</div>
              <p className="text-gray-600 mt-2">Tasks Managed</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600">500+</div>
              <p className="text-gray-600 mt-2">Teams</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
