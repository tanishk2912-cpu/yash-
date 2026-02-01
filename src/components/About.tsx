import { motion } from 'framer-motion';

export const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <div className="w-20 h-1.5 bg-indigo-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-slate-100 relative group">
                <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80" 
                    alt="Yash Profile" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-slate-800">
              I'm a dedicated developer based in India.
            </h3>
            <p className="text-slate-600 leading-relaxed">
              My journey in the world of technology began with a curiosity for how things work on the internet. 
              Over the years, I've honed my skills in web development, specializing in building modern, responsive, 
              and user-friendly applications.
            </p>
            <p className="text-slate-600 leading-relaxed">
              I love turning complex problems into simple, beautiful, and intuitive designs. 
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
              or enjoying a good cup of coffee.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <h4 className="font-bold text-slate-900 text-lg">Location</h4>
                <p className="text-slate-600">Mumbai, India</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg">Experience</h4>
                <p className="text-slate-600">3+ Years</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg">Email</h4>
                <p className="text-slate-600">yash@example.com</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg">Freelance</h4>
                <p className="text-green-600 font-medium">Available</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
