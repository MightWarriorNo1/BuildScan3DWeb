import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FolderOpen, 
  Upload, 
  Ruler, 
  FileText, 
  TrendingUp, 
  Clock,
  Plus,
  Eye
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockProjects } from '../data/mockData';

const Dashboard = () => {
  const { state } = useApp();
  const recentProjects = mockProjects.slice(0, 6);

  const stats = [
    {
      name: 'Total Projects',
      value: mockProjects.length.toString(),
      change: '+4.75%',
      changeType: 'positive',
      icon: FolderOpen,
    },
    {
      name: 'Active Projects',
      value: mockProjects.filter(p => p.status === 'active').length.toString(),
      change: '+2.02%',
      changeType: 'positive',
      icon: Clock,
    },
    {
      name: 'Total Measurements',
      value: mockProjects.reduce((acc, p) => acc + p.measurementCount, 0).toString(),
      change: '+12.5%',
      changeType: 'positive',
      icon: Ruler,
    },
    {
      name: 'Reports Generated',
      value: '18',
      change: '+7.2%',
      changeType: 'positive',
      icon: FileText,
    },
  ];

  const quickActions = [
    {
      name: 'Upload New Plans',
      description: 'Start a new project by uploading construction plans',
      href: '/upload',
      icon: Upload,
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'View All Projects',
      description: 'Browse and manage all your construction projects',
      href: '/projects',
      icon: FolderOpen,
      color: 'from-green-500 to-green-600',
    },
    {
      name: 'Generate Report',
      description: 'Create detailed reports for your projects',
      href: '/reports',
      icon: FileText,
      color: 'from-purple-500 to-purple-600',
    },
    {
      name: 'New Measurements',
      description: 'Add measurements to your construction plans',
      href: '/measurements',
      icon: Ruler,
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold">
          Welcome back, {state.user?.name}!
        </h1>
        <p className="mt-2 text-slate-300">
          Here's what's happening with your construction projects today.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-slate-900">
                      {stat.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <TrendingUp className="h-4 w-4 flex-shrink-0 self-center" />
                      <span className="sr-only">
                        {stat.changeType === 'positive' ? 'Increased' : 'Decreased'} by
                      </span>
                      {stat.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h2 className="text-xl font-semibold text-slate-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action, index) => (
            <Link
              key={action.name}
              to={action.href}
              className="group relative bg-gradient-to-r from-slate-50 to-white p-6 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <div className={`inline-flex rounded-lg p-3 bg-gradient-to-r ${action.color} text-white mb-4`}>
                <action.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 group-hover:text-slate-700">
                {action.name}
              </h3>
              <p className="mt-2 text-sm text-slate-500 group-hover:text-slate-600">
                {action.description}
              </p>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Projects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-900">Recent Projects</h2>
          <Link
            to="/projects"
            className="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium"
          >
            View all
            <Plus className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="aspect-w-16 aspect-h-10 mb-4">
                <img
                  src={project.thumbnail}
                  alt={project.name}
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-lg font-medium text-slate-900 group-hover:text-amber-600 transition-colors duration-200">
                {project.name}
              </h3>
              <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                {project.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex space-x-4 text-sm text-slate-500">
                  <span>{project.planCount} plans</span>
                  <span>{project.measurementCount} measurements</span>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  project.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : project.status === 'completed'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {project.status}
                </span>
              </div>
              <Link
                to={`/projects/${project.id}`}
                className="mt-4 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 transition-all duration-200 transform group-hover:scale-105"
              >
                <Eye className="mr-2 h-4 w-4" />
                View Project
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Subscription Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">
              {state.user?.subscriptionPlan?.toUpperCase()} Plan
            </h3>
            <p className="text-amber-100">
              Your subscription is active and ready to use
            </p>
          </div>
          <Link
            to="/subscription"
            className="inline-flex items-center px-4 py-2 border border-white/20 text-sm font-medium rounded-lg text-white hover:bg-white/10 transition-colors duration-200"
          >
            Manage Plan
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;