import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import FloatingParticles from '@/app/components/FloatingParticles';

interface LoginPageProps {
  onLogin: (email: string, role: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'employee' | 'manager' | 'admin'>('employee');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onLogin(email, selectedRole);
    }
  };

  const roles = [
    { value: 'employee', label: 'Employee', icon: User },
    { value: 'manager', label: 'Manager', icon: User },
    { value: 'admin', label: 'Admin', icon: User },
  ];

  return (
    <div className="size-full relative overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <FloatingParticles />
      
      <div className="size-full flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-10">
            {/* Logo/Header */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-8"
            >
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Blu-Reserve
              </h1>
              <p className="text-gray-600 text-sm">Cafeteria Seat Reservation Platform</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">W3 Email ID</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@ibm.com"
                    className="pl-11 h-12 border-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    required
                  />
                </div>
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="pl-11 h-12 border-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                    required
                  />
                </div>
              </motion.div>

              {/* Role Selection */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-3">Select Role</label>
                <div className="grid grid-cols-3 gap-3">
                  {roles.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setSelectedRole(role.value as any)}
                      className={`
                        relative p-4 rounded-xl border-2 transition-all duration-300
                        ${
                          selectedRole === role.value
                            ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-200'
                            : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                        }
                      `}
                    >
                      <role.icon className={`size-6 mx-auto mb-2 ${selectedRole === role.value ? 'text-blue-600' : 'text-gray-400'}`} />
                      <span className={`text-xs font-medium ${selectedRole === role.value ? 'text-blue-600' : 'text-gray-600'}`}>
                        {role.label}
                      </span>
                      {selectedRole === role.value && (
                        <motion.div
                          layoutId="role-shimmer"
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent rounded-xl"
                          initial={{ x: '-100%' }}
                          animate={{ x: '100%' }}
                          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all relative overflow-hidden group"
                >
                  <span className="relative z-10">Login</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                </Button>
              </motion.div>

              {/* Helper Text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xs text-center text-gray-500"
              >
                Internal enterprise access only
              </motion.p>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
