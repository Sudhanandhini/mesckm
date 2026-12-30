import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  GraduationCap,
  Users,
  Award,
  BookOpen,
  Trophy,
  Sparkles,
  Search,
  Filter,
  Star,
  CheckCircle,
  TrendingUp,
  Brain,
  Lightbulb,
  Target,
  Heart,
  Calendar,
  Mail,
  Phone,
  Globe,
  Briefcase,
  FileText,
  Eye,
  UserRound
} from 'lucide-react';
import ScrollToTop from '../components/ScrollToTop';
import img100 from '../assets/ban2.jpg';
import { facultyData } from '../data/faculty';

const departments = ['All', ...new Set(facultyData.map(member => member.department).sort())];
const phdCount = facultyData.filter(member => member.qualification.includes('Ph.D.')).length;

const Faculty = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const stats = [
    { icon: Users, count: facultyData.length, label: 'Qualified Faculty', color: 'from-[#990c28] to-[#c41537]' },
    { icon: GraduationCap, count: phdCount, label: 'Ph.D. Holders', color: 'from-[#facc15] to-yellow-600' },
    { icon: Calendar, count: '20+', label: 'Years Experience', color: 'from-[#990c28] to-[#c41537]' },
    { icon: FileText, count: '30+', label: 'Research Papers', color: 'from-[#facc15] to-yellow-600' }
  ];

  const features = [
    {
      icon: Brain,
      title: 'Experienced Faculty',
      description: 'Highly qualified teaching staff with extensive industry experience',
      color: 'from-[#990c28] to-[#c41537]'
    },
    {
      icon: BookOpen,
      title: 'Research Oriented',
      description: 'Active in research publications and academic conferences',
      color: 'from-[#facc15] to-yellow-600'
    },
    {
      icon: Target,
      title: 'Student Mentoring',
      description: 'Dedicated mentors guiding students throughout their journey',
      color: 'from-[#990c28] to-[#c41537]'
    }
  ];

  const filteredFaculty = facultyData.filter(faculty => {
    const matchesSearch = faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.designation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'All' || faculty.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
    <section className="relative  text-white py-24 overflow-hidden "
       style={{backgroundImage:  `url(${img100})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
     <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 overflow-hidden">
          <Motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 right-0 w-96 h-96 bg-[#facc15] opacity-10 rounded-full blur-3xl"
          />
          <Motion.div
            animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl"
          />
          <Motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/4 w-64 h-64 bg-green-500 opacity-5 rounded-full blur-2xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4">
          <Motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#facc15] to-yellow-600 rounded-3xl mb-6 shadow-2xl"
            >
              <GraduationCap className="w-12 h-12 text-white" />
            </Motion.div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-[#facc15] to-white bg-clip-text text-transparent">
              Teaching Faculty
            </h1>
            <Motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex items-center justify-center gap-3 mb-6"
            >
              <div className="h-1 w-16 bg-[#facc15] rounded-full"></div>
              <Motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 bg-white rounded-full"
              />
              <div className="h-1 w-16 bg-[#facc15] rounded-full"></div>
            </Motion.div>
            <p className="text-xl md:text-2xl text-gray-300">
              Dedicated Educators Committed to Excellence
            </p>
          </Motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-16 z-10 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <Motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat, idx) => (
              <Motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                className={`relative bg-gradient-to-br ${stat.color} rounded-3xl p-8 text-white shadow-2xl overflow-hidden group cursor-pointer`}
              >
                <Motion.div
                  className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                />

                <Motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4"
                >
                  <stat.icon className="w-8 h-8" />
                </Motion.div>

                <div className="text-4xl font-bold mb-2 text-center">{stat.count}</div>
                <div className="text-sm text-center opacity-90">{stat.label}</div>

                <Motion.div
                  className="absolute -bottom-10 -right-10 w-32 h-32 bg-white rounded-full opacity-10"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </Motion.div>
            ))}
          </Motion.div>
        </div>
      </section>

      {/* About Faculty Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <Motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-0.5 w-16 bg-[#990c28]"></div>
              <span className="text-[#990c28] font-bold text-sm uppercase tracking-wider">About Our Team</span>
              <div className="h-0.5 w-16 bg-[#990c28]"></div>
            </div>
            <h2 className="text-5xl font-bold text-[#990c28] mb-4">About Our Faculty</h2>
            <Motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-2 w-32 bg-gradient-to-r from-[#facc15] to-yellow-600 mx-auto rounded-full mb-6"
            />
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-8 md:p-12 border-l-4 border-[#facc15] mb-12"
          >
            <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
              <p>
                Our college takes pride in its <span className="font-bold text-[#990c28]">highly qualified and experienced teaching faculty</span>. Each faculty member
                brings expertise in their respective fields, ensuring quality education for all students.
              </p>
              <p>
                The faculty members are excellent educators, active researchers, and dedicated mentors who guide
                students throughout their academic journey. With <span className="font-bold text-[#990c28]">{phdCount} Ph.D. holders</span> and numerous research publications,
                our team represents the pinnacle of academic excellence.
              </p>
            </div>
          </Motion.div>

          {/* Features Grid */}
          <Motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {features.map((feature, idx) => (
              <Motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                className={`relative bg-gradient-to-br ${feature.color} rounded-3xl p-8 text-white shadow-2xl overflow-hidden group`}
              >
                <Motion.div
                  className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                />

                <Motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: idx * 0.3 }}
                  className="relative z-10"
                >
                  <Motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  >
                    <feature.icon className="w-10 h-10" />
                  </Motion.div>

                  <h3 className="text-2xl font-bold mb-4 text-center">{feature.title}</h3>
                  <p className="text-center opacity-90 leading-relaxed">
                    {feature.description}
                  </p>
                </Motion.div>

                <Motion.div
                  className="absolute -bottom-10 -right-10 w-32 h-32 bg-white rounded-full opacity-10"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </Motion.div>
            ))}
          </Motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <div className="grid md:grid-cols-2 gap-6">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or designation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#facc15] focus:border-transparent transition-all"
                />
              </div>

              {/* Department Filter */}
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#facc15] focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-4 text-center text-gray-600">
              Showing <span className="font-bold text-[#990c28]">{filteredFaculty.length}</span> faculty members
            </div>
          </Motion.div>
        </div>
      </section>

      {/* Faculty Table Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-[#facc15] text-[#990c28] px-6 py-2 rounded-full font-semibold mb-4"
            >
              <Sparkles className="w-5 h-5" />
              <span>Our Team</span>
            </Motion.div>
            <h2 className="text-5xl font-bold text-[#990c28] mb-4">Faculty Directory</h2>
            <Motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-2 w-32 bg-gradient-to-r from-[#facc15] to-yellow-600 mx-auto rounded-full"
            />
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#990c28] to-[#c41537] p-6">
              <h3 className="text-3xl font-bold text-center text-white">Teaching Staff Details</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b-2 border-[#990c28]">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold text-gray-700">Sl. No.</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-700">Photo</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-700">Name</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-700">Department</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-700">Designation</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-700">Qualification</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-700">Date of Entry</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFaculty.map((faculty, index) => (
                    <Motion.tr
                      key={faculty.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ backgroundColor: '#fef3c7' }}
                      className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} transition-all duration-300`}
                    >
                      <td className="px-6 py-4 border-b">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#990c28] to-[#c41537] rounded-lg flex items-center justify-center text-white font-bold">
                          {faculty.id}
                        </div>
                      </td>
                      <td className="px-6 py-4 border-b">
                        <Motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="w-28 h-[72px] rounded-xl overflow-hidden border-2 border-[#facc15] shadow-lg"
                        >
                          {faculty.image ? (
                            <img
                              src={faculty.image}
                              alt={faculty.name}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <div className="grid h-full place-items-center bg-gray-100 text-gray-500">
                              <UserRound size={32} aria-label="Photo unavailable" role="img" />
                            </div>
                          )}
                        </Motion.div>
                      </td>
                      <td className="px-6 py-4 border-b">
                        <div className="font-bold text-gray-800">{faculty.name}</div>
                      </td>
                      <td className="px-6 py-4 border-b">
                        <span className="inline-block bg-[#facc15] text-[#990c28] px-3 py-1 rounded-full text-sm font-semibold">
                          {faculty.department}
                        </span>
                      </td>
                      <td className="px-6 py-4 border-b text-gray-700">{faculty.designation}</td>
                      <td className="px-6 py-4 border-b">
                        <div className="flex flex-wrap gap-1">
                          {faculty.qualification.split(',').map((qual, idx) => (
                            <span key={idx} className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                              {qual.trim()}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 border-b text-gray-600 whitespace-nowrap">{faculty.dateOfEntry}</td>
                    </Motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
        <Motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-96 h-96 bg-[#990c28] opacity-5 rounded-full blur-3xl"
        />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <Motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-[#990c28] via-[#990c28] to-[#990c28] rounded-[3rem] shadow-2xl p-16 text-white overflow-hidden"
          >
            <Motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-0 left-0 w-full h-full bg-[#990c28] opacity-10 rounded-[3rem]"
            />

            <Motion.div className="relative z-10 text-center">
              <Motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="inline-block mb-6"
              >
                <Sparkles className="w-16 h-16 text-[#facc15] mx-auto" />
              </Motion.div>

              <h2 className="text-5xl font-bold mb-6">Join Our Faculty</h2>

              <p className="text-xl mb-10 max-w-3xl mx-auto leading-relaxed text-gray-200">
                Be part of an exceptional team of educators dedicated to shaping the future.
                We're always looking for passionate and qualified individuals to join our faculty.
              </p>

              <Motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <a href="/contact" className="inline-flex items-center gap-3 bg-[#facc15] hover:bg-yellow-600 text-[#990c28] px-12 py-6 rounded-full font-bold transition-all shadow-2xl text-lg">
                    <Mail className="w-6 h-6" />
                    <span>Get In Touch</span>
                  </a>
                </Motion.div>
                <Motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <a href="/admissions" className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-12 py-6 rounded-full font-bold transition-all border-2 border-white/30">
                    <span>Learn More</span>
                    <Eye className="w-6 h-6" />
                  </a>
                </Motion.div>
              </Motion.div>

              <Motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="mt-12 flex items-center justify-center gap-8 text-sm flex-wrap"
              >
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#facc15]" />
                  <span>{facultyData.length} Expert Faculty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#facc15]" />
                  <span>{phdCount} Ph.D. Holders</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#facc15]" />
                  <span>Excellence in Teaching</span>
                </div>
              </Motion.div>
            </Motion.div>

            <Motion.div
              className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500 rounded-full opacity-10 blur-3xl"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
          </Motion.div>
        </div>
      </section>
      <ScrollToTop />
    </div>
  );
};

export default Faculty;