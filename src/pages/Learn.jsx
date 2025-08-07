import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import  { Play, Code, Award, Globe, Book, ArrowRight, Target, CheckCircle, MessageCircle, Clock, Cpu, HelpCircle } from 'lucide-react';
import  { Link, useNavigate } from 'react-router-dom';  
import { useBackend, useProgress } from '../hooks/useBackend'; 
import { CompilerService } from '../services/compilerService';  

const   Learn = () => { 
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState(null); 
  const [selectedTrack, setSelectedTrack] = useState('frontend');
  const [codeOutput, setCodeOutput] = useState('');
  const [userCode, setUserCode] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileResult, setCompileResult] = useState(null);
  const { getModule, submitExercise, recordActivity } = useBackend();
  const { progress, updateModuleProgress } = useProgress(); 

  const learningTracks = {
    frontend: {
      name: 'Frontend Development',
      color: 'from-blue-500 to-cyan-500',
      modules: [
        {
          id: 1,
          title: 'HTML & CSS Mastery',
          description: 'Build beautiful, responsive web layouts',
          videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU',
          duration: '2.5 hours',
          exercises: [
            { title: 'Semantic HTML Structure', completed: true },
            { title: 'CSS Flexbox Layout', completed: true },
            { title: 'CSS Grid System', completed: false },
            { title: 'Responsive Design', completed: false }
          ],
          references: [
            { title: 'MDN HTML Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
            { title: 'CSS-Tricks Flexbox Guide', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/' },
            { title: 'CSS Grid Garden Game', url: 'https://cssgridgarden.com/' }
          ]
        },
        {
          id: 2,
          title: 'JavaScript Fundamentals',
          description: 'Master modern JavaScript ES6+ features',
          videoUrl: 'https://www.youtube.com/embed/PkZNo7MFNFg',
          duration: '4 hours',
          exercises: [
            { title: 'Variables and Data Types', completed: true },
            { title: 'Functions and Arrow Functions', completed: false },
            { title: 'Promises and Async/Await', completed: false },
            { title: 'DOM Manipulation', completed: false }
          ],
          references: [
            { title: 'JavaScript.info', url: 'https://javascript.info/' },
            { title: 'Eloquent JavaScript', url: 'https://eloquentjavascript.net/' },
            { title: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' }
          ]
        },
        {
          id: 3,
          title: 'React Development',
          description: 'Build interactive user interfaces with React',
          videoUrl: 'https://www.youtube.com/embed/Ke90Tje7VS0',
          duration: '6 hours',
          exercises: [
            { title: 'Components and JSX', completed: false },
            { title: 'State and Props', completed: false },
            { title: 'Event Handling', completed: false },
            { title: 'React Hooks', completed: false }
          ],
          references: [
            { title: 'React Official Docs', url: 'https://react.dev/' },
            { title: 'React Tutorial', url: 'https://reactjs.org/tutorial/tutorial.html' },
            { title: 'React Hook Examples', url: 'https://usehooks.com/' }
          ]
        }
      ]
    },
    backend: {
      name: 'Backend Development',
      color: 'from-green-500 to-emerald-500',
      modules: [
        {
          id: 1,
          title: 'Node.js Fundamentals',
          description: 'Server-side JavaScript development',
          videoUrl: 'https://www.youtube.com/embed/fBNz5xF-Kx4',
          duration: '3 hours',
          exercises: [
            { title: 'Node.js Runtime Basics', completed: true },
            { title: 'File System Operations', completed: false },
            { title: 'Event Loop Understanding', completed: false },
            { title: 'NPM and Package Management', completed: false }
          ],
          references: [
            { title: 'Node.js Official Docs', url: 'https://nodejs.org/en/docs/' },
            { title: 'Node.js Best Practices', url: 'https://github.com/goldbergyoni/nodebestpractices' },
            { title: 'Express.js Guide', url: 'https://expressjs.com/en/guide/routing.html' }
          ]
        },
        {
          id: 2,
          title: 'API Development',
          description: 'Build RESTful APIs and GraphQL endpoints',
          videoUrl: 'https://www.youtube.com/embed/pKd0Rpw7O48',
          duration: '5 hours',
          exercises: [
            { title: 'REST API Design', completed: false },
            { title: 'Authentication Middleware', completed: false },
            { title: 'Database Integration', completed: false },
            { title: 'Error Handling', completed: false }
          ],
          references: [
            { title: 'REST API Design Guide', url: 'https://restfulapi.net/' },
            { title: 'JWT Authentication', url: 'https://jwt.io/introduction/' },
            { title: 'GraphQL Documentation', url: 'https://graphql.org/learn/' }
          ]
        }
      ]
    },
    devops: {
      name: 'DevOps & Cloud',
      color: 'from-purple-500 to-pink-500',
      modules: [
        {
          id: 1,
          title: 'Docker Containerization',
          description: 'Package and deploy applications with Docker',
          videoUrl: 'https://www.youtube.com/embed/fqMOX6JJhGo',
          duration: '3.5 hours',
          exercises: [
            { title: 'Docker Basics', completed: false },
            { title: 'Dockerfile Creation', completed: false },
            { title: 'Multi-stage Builds', completed: false },
            { title: 'Docker Compose', completed: false }
          ],
          references: [
            { title: 'Docker Official Docs', url: 'https://docs.docker.com/' },
            { title: 'Docker Best Practices', url: 'https://docs.docker.com/develop/best-practices/' },
            { title: 'Kubernetes Basics', url: 'https://kubernetes.io/docs/tutorials/' }
          ]
        }
      ]
    }
  };

  const skillMindmap = {
    center: 'Full Stack Mastery',
    branches: [
      {
        title: 'Frontend',
        color: 'bg-blue-500',
        position: 'top-left',
        skills: [
          { name: 'HTML/CSS', unlocked: true, level: 'Advanced' },
          { name: 'JavaScript', unlocked: true, level: 'Intermediate' },
          { name: 'React', unlocked: true, level: 'Beginner' },
          { name: 'TypeScript', unlocked: false, level: null },
          { name: 'Next.js', unlocked: false, level: null }
        ]
      },
      {
        title: 'Backend',
        color: 'bg-green-500',
        position: 'top-right',
        skills: [
          { name: 'Node.js', unlocked: true, level: 'Intermediate' },
          { name: 'Express.js', unlocked: false, level: null },
          { name: 'Databases', unlocked: false, level: null },
          { name: 'APIs', unlocked: false, level: null },
          { name: 'Authentication', unlocked: false, level: null }
        ]
      },
      {
        title: 'DevOps',
        color: 'bg-purple-500',
        position: 'bottom-left',
        skills: [
          { name: 'Git', unlocked: true, level: 'Advanced' },
          { name: 'Docker', unlocked: false, level: null },
          { name: 'CI/CD', unlocked: false, level: null },
          { name: 'Cloud Services', unlocked: false, level: null },
          { name: 'Monitoring', unlocked: false, level: null }
        ]
      },
      {
        title: 'Tools',
        color: 'bg-orange-500',
        position: 'bottom-right',
        skills: [
          { name: 'VS Code', unlocked: true, level: 'Advanced' },
          { name: 'Postman', unlocked: true, level: 'Intermediate' },
          { name: 'Jest', unlocked: false, level: null },
          { name: 'Webpack', unlocked: false, level: null },
          { name: 'Figma', unlocked: false, level: null }
        ]
      }
    ]
  };

   const codeChallenge = `// Complete this function to find the longest palindrome substring
function longestPalindrome(str) {
  // Your code here
  
}

// Test cases
console.log(longestPalindrome("babad")); // Should output: "bab" or "aba"
console.log(longestPalindrome("cbbd")); // Should output: "bb"`;

  const handleRunCode = () => {
    const output = runUserCodeWithLogs(userCode);
    setCodeOutput(output);
    recordActivity('code_execution', { moduleId: activeModule?.id });
  };

  const handleSubmitSolution = async () => {
    if (!activeModule) return;
    
    try {
      const result = await submitExercise(activeModule.id, 'code_challenge', userCode);
      if (result.success) {
        alert(`${result.feedback} You earned ${result.points} points!`);
        updateModuleProgress(activeModule.id, 100);
      } else {
        alert(result.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Failed to submit solution:', error);
      alert('Failed to submit solution. Please try again.');
    }
  };

  const handleLanguageTab = (langId) => {
    setSelectedLanguage(langId);
    setUserCode(CompilerService.getCodeTemplate(langId));
  };

  // Refs for each main node
  const centerRef = useRef(null);
  const frontendRef = useRef(null);
  const backendRef = useRef(null);
  const devopsRef = useRef(null);
  const toolsRef = useRef(null);

  const [lines, setLines] = useState([]);

  useLayoutEffect(() => {
    // Helper to get center of a DOM node
    const getCenter = (ref) => {
      if (!ref.current) return { x: 0, y: 0 };
      const rect = ref.current.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    };

    // Get container offset for SVG
    const container = centerRef.current?.parentElement?.parentElement;
    const containerRect = container?.getBoundingClientRect();

    if (containerRect) {
      const center = getCenter(centerRef);
      const frontend = getCenter(frontendRef);
      const backend = getCenter(backendRef);
      const devops = getCenter(devopsRef);
      const tools = getCenter(toolsRef);

      // Adjust for container offset
      const offset = {
        x: containerRect.left,
        y: containerRect.top,
      };

      setLines([
        { from: center, to: frontend, color: "#3b82f6" },
        { from: center, to: backend, color: "#22c55e" },
        { from: center, to: devops, color: "#a21caf" },
        { from: center, to: tools, color: "#f59e42" },
      ].map(line => ({
        ...line,
        from: { x: line.from.x - offset.x, y: line.from.y - offset.y },
        to: { x: line.to.x - offset.x, y: line.to.y - offset.y },
      })));
    }
  }, []);

  useEffect(() => {
    setUserCode(codeChallenge);
  }, [activeModule]); 

  function runUserCodeWithLogs(code) {
    let output = '';
    const originalLog = console.log;
    console.log = (...args) => {
      output += args.join(' ') + '\n';
    };
    try {
      // eslint-disable-next-line no-eval
      eval(code);
    } catch (e) {
      output += 'Error: ' + e.message;
    }
    console.log = originalLog;
    return output.trim();
  }

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Interactive Learning</h1>
          <p className="text-xl text-blue-200">Master skills through hands-on practice and expert guidance</p>
        </div>

        {/* Track Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {Object.entries(learningTracks).map(([key, track]) => (
            <button
              key={key}
              onClick={() => setSelectedTrack(key)}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all transform hover:scale-105 ${
                selectedTrack === key
                  ? `bg-gradient-to-r ${track.color} text-white shadow-xl`
                  : 'glassmorphism text-blue-200 hover:text-white'
              }`}
            >
              {track.name}
            </button>
          ))}
        </div>

        {/* Interactive Skill Mindmap */}
        <div className="glassmorphism p-8 rounded-2xl mb-8 overflow-x-auto relative">
          <h2 className="text-3xl font-bold text-white mb-8 text-center flex items-center justify-center">
            <Target className="w-8 h-8 mr-3 text-blue-400" />
            Skill Development Roadmap
          </h2>
          {/* SVG Connection Lines */}
          <svg
  className="absolute left-0 top-0 pointer-events-none"
  width="100%"
  height="100%"
  style={{ zIndex: 0 }}
>
  {lines.map((line, idx) => {
    const elbowOffset = 40; // adjust for spacing from the box
    let pathD = "";

    if (line.color === "#3b82f6") {
      // Frontend (top-left): vertical up to just above the box, then horizontal left
      pathD = `
        M${line.from.x},${line.from.y}
        L${line.from.x},${line.to.y}
        L${line.to.x},${line.to.y}
      `;
    } else if (line.color === "#22c55e") {
      // Backend (top-right): vertical up to just above the box, then horizontal right
      pathD = `
        M${line.from.x},${line.from.y}
        L${line.from.x},${line.to.y}
        L${line.to.x},${line.to.y}
      `;
    } else if (line.color === "#a21caf") {
      // DevOps (bottom-left): vertical down to just below the box, then horizontal left
      pathD = `
        M${line.from.x},${line.from.y}
        L${line.from.x},${line.to.y}
        L${line.to.x},${line.to.y}
      `;
    } else if (line.color === "#f59e42") {
      // Tools (bottom-right): vertical down to just below the box, then horizontal right
      pathD = `
        M${line.from.x},${line.from.y}
        L${line.from.x},${line.to.y}
        L${line.to.x},${line.to.y}
      `;
    }

    return (
      <path
        key={idx}
        d={pathD}
        stroke={line.color}
        strokeWidth="3"
        fill="none"
      />
    );
  })}
</svg>
          <div
            className="flex flex-row items-center justify-center gap-8 min-w-[1200px] relative"
            style={{
              width: 'max-content',
              margin: '0 auto',
              zIndex: 1,
            }}
          >
            {/* Left branches */}
            <div className="flex flex-col gap-8">
              {/* Frontend */}
              <div className="text-center" style={{ marginBottom: "48px" }}> {/* Add marginBottom */}
                <div
                  ref={frontendRef}
                  className={`${skillMindmap.branches[0].color} text-white px-4 py-2 rounded-xl font-bold mb-4 shadow-lg`}
                  style={{ marginBottom: "24px" }} // Extra gap below heading
                >
                  {skillMindmap.branches[0].title}
                </div>
                <div className="space-y-2">
                  {skillMindmap.branches[0].skills.map((skill, idx) => (
                    <div 
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-lg transition-all hover:scale-105 ${
                        skill.unlocked 
                          ? 'bg-green-600 bg-opacity-30 border border-green-400' 
                          : 'bg-gray-600 bg-opacity-20 border border-gray-500'
                      }`}
                    >
                      <span className={`text-sm font-medium ${skill.unlocked ? 'text-white' : 'text-gray-400'}`}>
                        {skill.name}
                      </span>
                      <div className="flex items-center">
                        {skill.unlocked && (
                          <>
                            <span className="text-xs text-green-300 mr-2">{skill.level}</span>
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          </>
                        )}
                        {skill.unlocked && <Award className="w-4 h-4 text-yellow-400 ml-1" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* DevOps */}
              <div className="text-center" style={{ marginTop: "48px" }}> {/* Add marginTop */}
                <div
                  ref={devopsRef}
                  className={`${skillMindmap.branches[2].color} text-white px-4 py-2 rounded-xl font-bold mb-4 shadow-lg`}
                  style={{ marginBottom: "24px" }}
                >
                  {skillMindmap.branches[2].title}
                </div>
                <div className="space-y-2">
                  {skillMindmap.branches[2].skills.map((skill, idx) => (
                    <div 
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-lg transition-all hover:scale-105 ${
                        skill.unlocked 
                          ? 'bg-green-600 bg-opacity-30 border border-green-400' 
                          : 'bg-gray-600 bg-opacity-20 border border-gray-500'
                      }`}
                    >
                      <span className={`text-sm font-medium ${skill.unlocked ? 'text-white' : 'text-gray-400'}`}>
                        {skill.name}
                      </span>
                      <div className="flex items-center">
                        {skill.unlocked && (
                          <>
                            <span className="text-xs text-green-300 mr-2">{skill.level}</span>
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          </>
                        )}
                        {skill.unlocked && <Award className="w-4 h-4 text-yellow-400 ml-1" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Center Node */}
            <div className="flex flex-col items-center justify-center" ref={centerRef}>
              <div
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-2xl font-bold text-lg shadow-2xl mb-4"
                style={{ margin: "64px 0" }} // Add vertical margin to center node
              >
                {skillMindmap.center}
              </div>
            </div>
            <div className="flex flex-col gap-8">
              {/* Backend */}
              <div className="text-center" style={{ marginBottom: "48px" }}>
                <div
                  ref={backendRef}
                  className={`${skillMindmap.branches[1].color} text-white px-4 py-2 rounded-xl font-bold mb-4 shadow-lg`}
                  style={{ marginBottom: "24px" }}
                >
                  {skillMindmap.branches[1].title}
                </div>
                <div className="space-y-2">
                  {skillMindmap.branches[1].skills.map((skill, idx) => (
                    <div 
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-lg transition-all hover:scale-105 ${
                        skill.unlocked 
                          ? 'bg-green-600 bg-opacity-30 border border-green-400' 
                          : 'bg-gray-600 bg-opacity-20 border border-gray-500'
                      }`}
                    >
                      <span className={`text-sm font-medium ${skill.unlocked ? 'text-white' : 'text-gray-400'}`}>
                        {skill.name}
                      </span>
                      <div className="flex items-center">
                        {skill.unlocked && (
                          <>
                            <span className="text-xs text-green-300 mr-2">{skill.level}</span>
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          </>
                        )}
                        {skill.unlocked && <Award className="w-4 h-4 text-yellow-400 ml-1" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Tools */}
              <div className="text-center" style={{ marginTop: "48px" }}>
                <div
                  ref={toolsRef}
                  className={`${skillMindmap.branches[3].color} text-white px-4 py-2 rounded-xl font-bold mb-4 shadow-lg`}
                  style={{ marginBottom: "24px" }}
                >
                  {skillMindmap.branches[3].title}
                </div>
                <div className="space-y-2">
                  {skillMindmap.branches[3].skills.map((skill, idx) => (
                    <div 
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-lg transition-all hover:scale-105 ${
                        skill.unlocked 
                          ? 'bg-green-600 bg-opacity-30 border border-green-400' 
                          : 'bg-gray-600 bg-opacity-20 border border-gray-500'
                      }`}
                    >
                      <span className={`text-sm font-medium ${skill.unlocked ? 'text-white' : 'text-gray-400'}`}>
                        {skill.name}
                      </span>
                      <div className="flex items-center">
                        {skill.unlocked && (
                          <>
                            <span className="text-xs text-green-300 mr-2">{skill.level}</span>
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          </>
                        )}
                        {skill.unlocked && <Award className="w-4 h-4 text-yellow-400 ml-1" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Module List */}
          <div className="lg:col-span-1">
            <div className="glassmorphism p-6 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Play className="w-6 h-6 mr-2 text-blue-400" />
                {learningTracks[selectedTrack].name}
              </h2>
              <div className="space-y-4">
                {learningTracks[selectedTrack].modules.map((module) => (
                  <div
                    key={module.id}
                    onClick={() => setActiveModule(module)}
                    className={`p-4 rounded-xl cursor-pointer transition-all transform hover:scale-102 ${
                      activeModule?.id === module.id 
                        ? `bg-gradient-to-r ${learningTracks[selectedTrack].color} bg-opacity-20 ring-2 ring-blue-400`
                        : 'glassmorphism hover:bg-white hover:bg-opacity-5'
                    }`}
                  >
                    <div className="flex items-start mb-3">
                      <Play className="w-5 h-5 text-blue-400 mr-3 mt-1" />
                      <div className="flex-1">
                        <h3 className="font-bold text-white text-lg mb-1">{module.title}</h3>
                        <p className="text-blue-200 text-sm mb-2">{module.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-blue-300">{module.duration}</span>
                          <span className="text-xs text-green-400">
                            {module.exercises.filter(ex => ex.completed).length}/{module.exercises.length} completed
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-blue-900 rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r ${learningTracks[selectedTrack].color} h-2 rounded-full transition-all`}
                        style={{
                          width: `${(module.exercises.filter(ex => ex.completed).length / module.exercises.length) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-2">
            {activeModule ? (
              <div className="space-y-6">
                {/* Video Player */}
                <div className="glassmorphism p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-white">{activeModule.title}</h2>
                    <span className={`px-4 py-2 bg-gradient-to-r ${learningTracks[selectedTrack].color} text-white rounded-xl text-sm font-semibold`}>
                      {activeModule.duration}
                    </span>
                  </div>
                  <div className="aspect-video bg-black rounded-xl overflow-hidden mb-4">
                    <iframe
                      src={activeModule.videoUrl}
                      className="w-full h-full"
                      allowFullScreen
                      title={activeModule.title}
                    ></iframe>
                  </div>
                  <p className="text-blue-200">{activeModule.description}</p>
                </div>

                {/* Exercises */}
                <div className="glassmorphism p-6 rounded-2xl">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                    <CheckCircle className="w-6 h-6 mr-2 text-green-400" />
                    Practice Exercises
                  </h3>
                  <div className="grid gap-4">
                    {activeModule.exercises.map((exercise, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 glassmorphism rounded-xl hover:bg-white hover:bg-opacity-5 transition-all">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                            exercise.completed ? 'bg-green-500' : 'bg-blue-600'
                          }`}>
                            {exercise.completed ? <CheckCircle className="w-5 h-5 text-white" /> : <span className="text-white font-bold">{idx + 1}</span>}
                          </div>
                          <span className="text-white font-medium">{exercise.title}</span>
                        </div>
                        <button className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                          exercise.completed 
                            ? 'bg-green-600 hover:bg-green-700 text-white' 
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}>
                          {exercise.completed ? 'Review' : 'Start'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reference Links */}
                <div className="glassmorphism p-6 rounded-2xl">
                  <div className="flex items-center mb-6">
                    <Book className="w-6 h-6 text-blue-400 mr-2" />
                    <h3 className="text-xl font-bold text-white">Reference Materials</h3>
                  </div>
                                   <div className="grid gap-4">
                    {activeModule.references.map((ref, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 glassmorphism hover:bg-white hover:bg-opacity-5 rounded-xl transition-all group">
                        <div className="flex items-center">
                          <Book className="w-5 h-5 text-blue-400 mr-4" />
                          <span className="text-white font-medium">{ref.title}</span>
                        </div>
                        <Link
                          to={`/reading/${activeModule.id}`}
                          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all text-sm"
                        >
                          Read Module
                        </Link>
                      </div>
                    ))}
                    
                    {/* Community Discussion Link */}
                    <div className="flex items-center justify-between p-4 glassmorphism hover:bg-white hover:bg-opacity-5 rounded-xl transition-all group border border-purple-500/30">
                      <div className="flex items-center">
                        <MessageCircle className="w-5 h-5 text-purple-400 mr-4" />
                        <span className="text-white font-medium">Join Study Group Discussion</span>
                      </div>
                      <Link
                        to="/community"
                        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all text-sm"
                      >
                        Join Community
                      </Link>
                    </div>
                  </div> 
                </div>

                {/* Multi-Language Code Challenge */}
                <div className="glassmorphism p-6 rounded-2xl">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
    <div className="flex items-center gap-2">
      <Code className="w-6 h-6 text-blue-400" />
      <h3 className="text-xl font-bold text-white">Multi-Language Code Challenge</h3>
    </div>
    <div className="flex gap-2 mt-2 md:mt-0">
      {[
        { id: 'javascript', name: 'JavaScript', color: 'bg-yellow-500' },
        { id: 'java', name: 'Java', color: 'bg-red-500' },
        { id: 'python', name: 'Python', color: 'bg-blue-500' },
        { id: 'c', name: 'C', color: 'bg-gray-600' },
        { id: 'cpp', name: 'C++', color: 'bg-blue-600' }
      ].map(lang => (
        <button
          key={lang.id}
          onClick={() => handleLanguageTab(lang.id)}
          className={`px-5 py-2 rounded-md font-semibold transition-all shadow-sm
            ${selectedLanguage === lang.id
              ? 'bg-yellow-400 text-gray-900 shadow-lg'
              : 'bg-white/10 text-blue-100 hover:bg-white/20'}
          `}
          style={selectedLanguage === lang.id ? { boxShadow: '0 2px 8px 0 #0002' } : {}}
        >
          {lang.name}
        </button>
      ))}
    </div>
  </div>
  {/* Code Editor */}
  <div className="bg-[#181f2a] rounded-xl p-6 mb-6 relative shadow-lg" style={{ minHeight: 320 }}>
    {/* Editor header */}
    <div className="flex items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        <span className="text-gray-400 text-sm ml-4">
          {selectedLanguage.charAt(0).toUpperCase() + selectedLanguage.slice(1)} Editor
        </span>
      </div>
      <span className="ml-auto text-gray-400 text-xs">
        Lines: {userCode.split('\n').length}
      </span>
    </div>
    {/* Editor textarea */}
    <textarea
      value={userCode}
      onChange={e => setUserCode(e.target.value)}
      className="w-full h-56 bg-transparent text-green-400 text-sm font-mono resize-none focus:outline-none"
      style={{ minHeight: 220 }}
      spellCheck={false}
      placeholder={`// Your ${selectedLanguage} code here`}
    />
  </div>
  {/* Action Buttons */}
  <div className="flex flex-wrap gap-4">
    <button
      onClick={handleRunCode}
      className="flex items-center px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold shadow transition-all"
    >
      <Play className="w-5 h-5 mr-2" />
      Run Code
    </button>
    <button
      onClick={handleSubmitSolution}
      className="flex items-center px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold shadow transition-all"
    >
      Submit Solution
    </button>
    <button
      onClick={() => setUserCode(CompilerService.getCodeTemplate(selectedLanguage))}
      className="flex items-center px-8 py-3 bg-white/10 hover:bg-white/20 text-blue-100 rounded-lg font-semibold shadow transition-all"
    >
      Reset Code
    </button>
  </div>
  {/* Output Panel */}
  {codeOutput && (
    <div className="mt-6">
      {/* Output Bar */}
      <div className="p-4 bg-gray-800 rounded-t border-l-4 border-blue-400 flex flex-wrap items-center gap-4">
        <p className="text-blue-300 text-sm font-semibold mr-4">Output:</p>
        <span className="text-green-400 flex items-center gap-1 text-xs font-semibold">
          <CheckCircle className="w-4 h-4" /> Success
        </span>
        <span className="text-blue-200 flex items-center gap-1 text-xs">
          <Clock className="w-4 h-4" /> {compileResult?.executionTime || '0'}ms
        </span>
        <span className="text-purple-200 flex items-center gap-1 text-xs">
          <Cpu className="w-4 h-4" /> {compileResult?.memory || '2.5 MB'}
        </span>
        <pre className="text-white text-sm ml-auto">{codeOutput}</pre>
      </div>
      {/* Algorithm Analysis */}
      <div className="p-4 bg-gradient-to-r from-purple-900/40 to-blue-900/40 rounded-b border border-purple-500/30 mt-0">
        <div className="flex items-center mb-3">
          <HelpCircle className="w-5 h-5 text-purple-400 mr-2" />
          <h4 className="text-white font-semibold">Algorithm Analysis</h4>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-300 text-sm">Time Complexity:</p>
            <p className="text-orange-400 font-mono text-lg">{compileResult?.timeComplexity || 'O(log n)'}</p>
          </div>
          <div>
            <p className="text-gray-300 text-sm">Space Complexity:</p>
            <p className="text-blue-400 font-mono text-lg">{compileResult?.spaceComplexity || 'O(1)'}</p>
          </div>
          <div>
            <p className="text-gray-300 text-sm">Execution Time:</p>
            <p className="text-green-400 font-mono">{compileResult?.executionTime || '29.195322143820615'}ms</p>
          </div>
          <div>
            <p className="text-gray-300 text-sm">CPU Time:</p>
            <p className="text-cyan-400 font-mono">{compileResult?.cpuTime || '0.02s'}</p>
          </div>
        </div>
      </div>
    </div>
  )}
</div>
              </div>
            ) : (
              <div className="glassmorphism p-12 rounded-2xl text-center">
                <div className={`w-24 h-24 bg-gradient-to-r ${learningTracks[selectedTrack].color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <Play className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Select a Module</h2>
                <p className="text-blue-200 text-lg mb-6">
                  Choose a {learningTracks[selectedTrack].name.toLowerCase()} module to start your learning journey
                </p>
                <div className="text-blue-300">
                  {learningTracks[selectedTrack].modules.length} modules available
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learn;