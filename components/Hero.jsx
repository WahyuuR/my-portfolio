"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center bg-gray-950 text-white">
            <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl font-bold mb-4"
            >
                Halo, Saya <span className="text-blue-400">Wahyu</span>
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 max-w-lg mb-6"
            >
                Saya seorang lulusan Teknik Informatika yang fokus di pengembangan web modern dengan teknologi React dan Next.js.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
                <Button variant="default" size="lg">Lihat Proyek 🚀</Button>
            </motion.div>
        </section>
    );
}
