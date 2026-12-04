import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useMotionPreference } from '@/hooks/useMotionPreference';
interface Props {children:ReactNode;}
export default function RouteFrame({children}:Props){const {pathname}=useLocation();const {reduced}=useMotionPreference();return <motion.div key={pathname} initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.2}}>{children}</motion.div>;}
