import { motion } from 'motion/react';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import FloatingParticles from '@/app/components/FloatingParticles';

interface UnauthorizedPageProps {
  onBack: () => void;
}

export default function UnauthorizedPage({ onBack }: UnauthorizedPageProps) {
  return (
    <div className="size-full relative overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <FloatingParticles />
      
      <div className="size-full flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-12 max-w-md text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <ShieldAlert className="size-20 mx-auto mb-6 text-red-500" />
          </motion.div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-8">
            You don't have permission to access this resource. Please contact your administrator.
          </p>
          
          <Button
            onClick={onBack}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
          >
            Return to Login
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
