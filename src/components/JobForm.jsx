import React, { useState } from 'react';
import PlatformSelector from './PlatformSelector';
import OutputCard from './OutputCard';
import { Sparkles, Trash2, Loader2, FileText, Building2, MapPin, Briefcase, GraduationCap, DollarSign, AlignLeft, Target } from 'lucide-react';

const initialFormState = {
  jobTitle: '',
  companyName: '',
  location: '',
  employmentType: 'Full-time',
  experience: '',
  salary: '',
  description: '',
  skills: '',
};

const JobForm = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generatedPosts, setGeneratedPosts] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const clearForm = () => {
    setFormData(initialFormState);
    setSelectedPlatforms([]);
    setGeneratedPosts(null);
  };

  const generateContent = (platform, data) => {
    const { jobTitle, companyName, location, employmentType, experience, salary, description, skills } = data;
    const skillsList = skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : [];
    
    // Simulate slight format differences per platform
    if (platform === 'LinkedIn') {
      return `🚀 We are hiring a ${jobTitle || '[Job Title]'} at ${companyName || '[Company Name]'}! 🚀

Are you passionate about making an impact? We’re looking for a talented individual to join our growing team in ${location || '[Location]'}.

💼 Type: ${employmentType}
🕰️ Experience: ${experience || '[Experience]'}
💰 Salary: ${salary || '[Salary Range]'}

📌 About the Role:
${description || 'Join us to work on exciting projects and drive innovation!'}

🔥 Key Skills We're Looking For:
${skillsList.map(skill => `✅ ${skill}`).join('\n') || '✅ [Skill 1]\n✅ [Skill 2]\n✅ [Skill 3]'}

Ready to take your career to the next level? Apply now or tag someone who would be a great fit!
#hiring #${jobTitle?.replace(/\s+/g, '') || 'Job'} #${companyName?.replace(/\s+/g, '') || 'Company'} #careers`;
    }
    
    if (platform === 'Naukri') {
      return `Hiring for ${jobTitle || '[Job Title]'} | ${companyName || '[Company Name]'}
Location: ${location || '[Location]'}
Experience: ${experience || '[Experience]'}
Salary: ${salary || 'Not Disclosed'}
Employment Type: ${employmentType}

Job Description:
${description || 'Looking for a dedicated professional to handle core responsibilities and contribute to team success.'}

Required Skills:
${skillsList.join(' | ') || 'Skill 1 | Skill 2 | Skill 3'}

Role: ${jobTitle || '[Role]'}
Industry Type: IT / Software Services
Department: Engineering - Software & QA
Employment Type: ${employmentType}, Permanent`;
    }

    if (platform === 'Indeed') {
      return `Job Title: ${jobTitle || '[Job Title]'}
Company: ${companyName || '[Company Name]'}
Location: ${location || '[Location]'}
Job Type: ${employmentType}

About Us:
${companyName || '[Company Name]'} is looking for a knowledgeable ${jobTitle || '[Job Title]'} to join our team in ${location || '[Location]'}.

Responsibilities:
${description || '- Perform assigned tasks effectively\n- Collaborate with team members'}

Qualifications & Experience:
- ${experience || '[X years]'} of experience required
- Required skills: ${skillsList.join(', ') || '[Skill 1], [Skill 2]'}

Pay: ${salary || 'Competitive'}

Benefits:
- Flexible Schedule
- Paid Time Off
- Health Insurance`;
    }

    // Glassdoor fallback
    return `${companyName || '[Company Name]'} is currently hiring a ${jobTitle || '[Job Title]'} in ${location || '[Location]'}.

Job Details
- Employment Type: ${employmentType}
- Experience Level: ${experience || '[Experience]'}
- Estimated Salary: ${salary || '[Salary]'}

Role Description:
${description || 'A great opportunity to join a fast-paced and rewarding environment.'}

Required Skills: ${skillsList.join(', ') || '[Skill 1], [Skill 2]'}

Why Work With Us?
Our employees rate us highly for our company culture, work-life balance, and continuous learning opportunities.`;
  };

  const handleGenerate = () => {
    if (selectedPlatforms.length === 0) {
      alert('Please select at least one platform.');
      return;
    }

    setLoading(true);
    setGeneratedPosts(null);

    // Simulate API call/processing time
    setTimeout(() => {
      const results = {};
      selectedPlatforms.forEach((platform) => {
        results[platform] = generateContent(platform, formData);
      });
      setGeneratedPosts(results);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form Setup */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">Job Details</h2>
                <p className="text-sm text-slate-500 mt-1">Fill in the core information for your job listing</p>
              </div>
              <button 
                onClick={clearForm}
                className="text-slate-500 hover:text-red-600 transition-colors flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" /> Clear
              </button>
            </div>

            <div className="p-6 space-y-6 flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                    <FileText className="w-4 h-4 text-slate-400" /> Job Title
                  </label>
                  <input
                    type="text"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    placeholder="e.g. Senior Frontend Engineer"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                    <Building2 className="w-4 h-4 text-slate-400" /> Company Name
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    placeholder="e.g. TechCorp Inc."
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" /> Job Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    placeholder="e.g. Remote, or New York, NY"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                    <Briefcase className="w-4 h-4 text-slate-400" /> Employment Type
                  </label>
                  <select
                    name="employmentType"
                    value={formData.employmentType}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none bg-white appearance-none"
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                    <GraduationCap className="w-4 h-4 text-slate-400" /> Experience Required
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    placeholder="e.g. 3-5 Years"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                    <DollarSign className="w-4 h-4 text-slate-400" /> Salary Range
                  </label>
                  <input
                    type="text"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    placeholder="e.g. $100k - $120k"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                  <AlignLeft className="w-4 h-4 text-slate-400" /> Job Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none resize-y"
                  placeholder="Describe the role, responsibilities, and impact..."
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                  <Target className="w-4 h-4 text-slate-400" /> Skills Required
                </label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                  placeholder="e.g. React, Node.js, TypeScript, Tailwind (comma separated)"
                />
                <p className="text-xs text-slate-400 mt-1.5 ml-1">Separate individual skills with a comma</p>
              </div>
            </div>
          </div>

          <PlatformSelector 
            selectedPlatforms={selectedPlatforms} 
            setSelectedPlatforms={setSelectedPlatforms} 
          />

          <button
            onClick={handleGenerate}
            disabled={loading || selectedPlatforms.length === 0}
            className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 text-lg font-semibold text-white transition-all shadow-md shadow-blue-500/20 active:scale-[0.99]
              ${loading || selectedPlatforms.length === 0 
                ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'}
            `}
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Generating Awesome Posts...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                Generate Job Posts
              </>
            )}
          </button>
        </div>

        {/* Right Column: Results Stream */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-8 space-y-6">
            {!generatedPosts && !loading && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Ready to Generate</h3>
                <p className="text-slate-500 max-w-sm">Fill in the job details, select your target platforms, and click generate to see the magic happen.</p>
              </div>
            )}
            
            {loading && (
              <div className="space-y-4">
                {selectedPlatforms.map(platform => (
                  <div key={platform} className="animate-pulse bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex gap-4 items-center mb-4">
                      <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                      <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      <div className="h-3 bg-slate-200 rounded w-5/6"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {generatedPosts && !loading && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-semibold text-slate-800">Generated Posts</h2>
                  <span className="text-sm font-medium text-slate-500">{Object.keys(generatedPosts).length} platforms</span>
                </div>
                {Object.entries(generatedPosts).map(([platform, content]) => (
                  <OutputCard key={platform} platform={platform} content={content} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobForm;
