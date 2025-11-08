import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaCode, FaChartBar, FaPalette, FaCog, FaCheck, FaTimes, 
  FaGlasses, FaCube, FaTable, FaChevronDown, FaFont, FaMagic,
  FaImage, FaShapes, FaSun, FaMoon, FaScroll, FaLayerGroup,
  FaSpinner, FaBars, FaBorderAll, FaTh, FaMouse, FaStar,
  FaThLarge, FaAd, FaEyeSlash, FaTextHeight, FaHandPointer, FaMobile,
  FaEye, FaMousePointer, FaTags, FaBolt, FaInfoCircle, FaChevronCircleDown,
  FaWindowMaximize, FaImages, FaList
} from 'react-icons/fa'

const CssToolkit = () => {
  const [activeTab, setActiveTab] = useState('code')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [switchState, setSwitchState] = useState(false)

  // Sample code for display
  const sampleCode = `// Advanced React Component
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function AdvancedCard() {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass-card"
    >
      <h3>Glassmorphism Card</h3>
    </motion.div>
  )
}`

  // Chart data
  const chartData = [
    { label: 'React', value: 95, color: 'bg-blue-500' },
    { label: 'TypeScript', value: 90, color: 'bg-purple-500' },
    { label: 'Node.js', value: 85, color: 'bg-green-500' },
    { label: 'CSS', value: 88, color: 'bg-pink-500' },
    { label: 'MongoDB', value: 80, color: 'bg-yellow-500' },
  ]

  const lineChartData = [
    { month: 'Jan', value: 65 },
    { month: 'Feb', value: 78 },
    { month: 'Mar', value: 90 },
    { month: 'Apr', value: 85 },
    { month: 'May', value: 95 },
    { month: 'Jun', value: 88 },
  ]

  const tabs = [
    { id: 'code', label: 'Code Display', icon: FaCode },
    { id: 'charts', label: 'Charts & Graphs', icon: FaChartBar },
    { id: 'components', label: 'UI Components', icon: FaPalette },
    { id: 'glassmorphism', label: 'Glassmorphism', icon: FaGlasses },
    { id: '3d', label: '3D Effects', icon: FaCube },
    { id: 'text-effects', label: 'Text Effects', icon: FaFont },
    { id: 'neumorphism', label: 'Neumorphism', icon: FaMagic },
    { id: 'gradients', label: 'Gradients', icon: FaSun },
    { id: 'shapes', label: 'Morphing Shapes', icon: FaShapes },
    { id: 'filters', label: 'Image Filters', icon: FaImage },
    { id: 'shadows', label: 'Shadows & Lighting', icon: FaMoon },
    { id: 'backgrounds', label: 'Backgrounds', icon: FaLayerGroup },
    { id: 'borders', label: 'Border Effects', icon: FaBorderAll },
    { id: 'cards', label: 'Advanced Cards', icon: FaTh },
    { id: 'navigation', label: 'Navigation', icon: FaBars },
    { id: 'scroll', label: 'Scroll Effects', icon: FaMouse },
    { id: 'particles', label: 'Particles', icon: FaStar },
    { id: 'layouts', label: 'Layouts', icon: FaThLarge },
    { id: 'blend-modes', label: 'Blend Modes', icon: FaAd },
    { id: 'masks', label: 'Mask Effects', icon: FaEyeSlash },
    { id: 'typography', label: 'Typography', icon: FaTextHeight },
    { id: 'interactive', label: 'Interactive', icon: FaHandPointer },
    { id: 'responsive', label: 'Responsive', icon: FaMobile },
    { id: 'overlays', label: 'Overlays', icon: FaEye },
    { id: 'transitions', label: 'Transitions', icon: FaScroll },
    { id: 'loading', label: 'Loading States', icon: FaSpinner },
    { id: 'hover-effects', label: 'Hover Effects', icon: FaMousePointer },
    { id: 'button-variants', label: 'Button Variants', icon: FaBolt },
    { id: 'badges', label: 'Badges', icon: FaTags },
    { id: 'tooltips', label: 'Tooltips', icon: FaInfoCircle },
    { id: 'dropdowns', label: 'Dropdowns', icon: FaChevronCircleDown },
    { id: 'modals', label: 'Modals', icon: FaWindowMaximize },
    { id: 'carousels', label: 'Carousels', icon: FaImages },
    { id: 'accordions', label: 'Accordions', icon: FaList },
    { id: 'animations', label: 'Animations', icon: FaCog },
    { id: 'forms', label: 'Forms & Inputs', icon: FaTable },
  ]

  return (
    <section id="toolkit" className="section-container bg-gray-900/50">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 px-4">
          <span className="gradient-text">Advanced CSS Toolkit</span>
        </h2>
        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
          A comprehensive collection of advanced CSS components, effects, and utilities for modern web development
        </p>
      </motion.div>

      {/* Tabs Navigation */}
      <div className="overflow-x-auto pb-4 mb-8 -mx-4 px-4 scrollbar-hide">
        <div className="flex flex-nowrap justify-start sm:justify-center gap-2 sm:gap-3 min-w-max sm:min-w-0">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-lg font-medium transition-all text-xs sm:text-sm whitespace-nowrap touch-manipulation min-h-[44px] ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <tab.icon className="text-sm sm:text-base" />
              <span className="hidden xs:inline">{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'code' && (
          <motion.div
            key="code"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <CodeDisplaySection code={sampleCode} />
          </motion.div>
        )}

        {activeTab === 'charts' && (
          <motion.div
            key="charts"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ChartsSection chartData={chartData} lineChartData={lineChartData} />
          </motion.div>
        )}

        {activeTab === 'components' && (
          <motion.div
            key="components"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ComponentsSection setIsModalOpen={setIsModalOpen} setIsDropdownOpen={setIsDropdownOpen} isDropdownOpen={isDropdownOpen} />
          </motion.div>
        )}

        {activeTab === 'glassmorphism' && (
          <motion.div
            key="glassmorphism"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <GlassmorphismSection />
          </motion.div>
        )}

        {activeTab === '3d' && (
          <motion.div
            key="3d"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ThreeDEffectsSection />
          </motion.div>
        )}

        {activeTab === 'animations' && (
          <motion.div
            key="animations"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <AnimationsSection />
          </motion.div>
        )}

        {activeTab === 'forms' && (
          <motion.div
            key="forms"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <FormsSection switchState={switchState} setSwitchState={setSwitchState} />
          </motion.div>
        )}

        {activeTab === 'text-effects' && (
          <motion.div
            key="text-effects"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <TextEffectsSection />
          </motion.div>
        )}

        {activeTab === 'neumorphism' && (
          <motion.div
            key="neumorphism"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <NeumorphismSection />
          </motion.div>
        )}

        {activeTab === 'gradients' && (
          <motion.div
            key="gradients"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <GradientsSection />
          </motion.div>
        )}

        {activeTab === 'shapes' && (
          <motion.div
            key="shapes"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <MorphingShapesSection />
          </motion.div>
        )}

        {activeTab === 'filters' && (
          <motion.div
            key="filters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ImageFiltersSection />
          </motion.div>
        )}

        {activeTab === 'shadows' && (
          <motion.div
            key="shadows"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ShadowsSection />
          </motion.div>
        )}

        {activeTab === 'backgrounds' && (
          <motion.div
            key="backgrounds"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <BackgroundsSection />
          </motion.div>
        )}

        {activeTab === 'transitions' && (
          <motion.div
            key="transitions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <TransitionsSection />
          </motion.div>
        )}

        {activeTab === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <LoadingStatesSection />
          </motion.div>
        )}

        {activeTab === 'borders' && (
          <motion.div
            key="borders"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <BorderEffectsSection />
          </motion.div>
        )}

        {activeTab === 'cards' && (
          <motion.div
            key="cards"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <AdvancedCardsSection />
          </motion.div>
        )}

        {activeTab === 'navigation' && (
          <motion.div
            key="navigation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <NavigationEffectsSection />
          </motion.div>
        )}

        {activeTab === 'scroll' && (
          <motion.div
            key="scroll"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ScrollEffectsSection />
          </motion.div>
        )}

        {activeTab === 'particles' && (
          <motion.div
            key="particles"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ParticleEffectsSection />
          </motion.div>
        )}

        {activeTab === 'layouts' && (
          <motion.div
            key="layouts"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <LayoutsSection />
          </motion.div>
        )}

        {activeTab === 'blend-modes' && (
          <motion.div
            key="blend-modes"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <BlendModesSection />
          </motion.div>
        )}

        {activeTab === 'masks' && (
          <motion.div
            key="masks"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <MaskEffectsSection />
          </motion.div>
        )}

        {activeTab === 'typography' && (
          <motion.div
            key="typography"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <TypographySection />
          </motion.div>
        )}

        {activeTab === 'interactive' && (
          <motion.div
            key="interactive"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <InteractiveSection />
          </motion.div>
        )}

        {activeTab === 'responsive' && (
          <motion.div
            key="responsive"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ResponsiveSection />
          </motion.div>
        )}

        {activeTab === 'overlays' && (
          <motion.div
            key="overlays"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <OverlaysSection />
          </motion.div>
        )}

        {activeTab === 'hover-effects' && (
          <motion.div
            key="hover-effects"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <HoverEffectsSection />
          </motion.div>
        )}

        {activeTab === 'button-variants' && (
          <motion.div
            key="button-variants"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ButtonVariantsSection />
          </motion.div>
        )}

        {activeTab === 'badges' && (
          <motion.div
            key="badges"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <BadgesSection />
          </motion.div>
        )}

        {activeTab === 'tooltips' && (
          <motion.div
            key="tooltips"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <TooltipsSection />
          </motion.div>
        )}

        {activeTab === 'dropdowns' && (
          <motion.div
            key="dropdowns"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <DropdownsSection />
          </motion.div>
        )}

        {activeTab === 'modals' && (
          <motion.div
            key="modals"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ModalsSection />
          </motion.div>
        )}

        {activeTab === 'carousels' && (
          <motion.div
            key="carousels"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <CarouselsSection />
          </motion.div>
        )}

        {activeTab === 'accordions' && (
          <motion.div
            key="accordions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <AccordionsSection />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <Modal onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>
    </section>
  )
}

// Code Display Section
const CodeDisplaySection = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-bold text-white">Advanced Code Display</h3>
        <motion.button
          onClick={copyToClipboard}
          className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors text-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {copied ? 'Copied!' : 'Copy Code'}
        </motion.button>
      </div>
      <p className="text-gray-400 mb-4 text-sm">
        Beautiful code display with syntax highlighting using pure CSS. Features monospace fonts, line numbers, and copy functionality.
      </p>
      <div className="relative">
        <pre className="code-display bg-gray-900 rounded-lg p-6 overflow-x-auto border border-gray-700">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}

// Charts Section
const ChartsSection = ({ 
  chartData, 
  lineChartData 
}: { 
  chartData: Array<{ label: string; value: number; color: string }>
  lineChartData: Array<{ month: string; value: number }>
}) => {
  const maxValue = Math.max(...lineChartData.map(d => d.value))

  return (
    <div className="space-y-8">
      {/* Bar Chart */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">CSS Bar Chart</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Pure CSS bar charts with animated fills and gradient effects. No JavaScript required for rendering.
        </p>
        <div className="space-y-4">
          {chartData.map((item, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300 font-medium">{item.label}</span>
                <span className="text-gray-400 text-sm">{item.value}%</span>
              </div>
              <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className={`h-full ${item.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Line Chart */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">CSS Line Chart</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Line chart visualization using CSS gradients and transforms. Shows data trends over time.
        </p>
        <div className="line-chart-container">
          <div className="line-chart">
            {lineChartData.map((point, index) => {
              const height = (point.value / maxValue) * 100
              const left = (index / (lineChartData.length - 1)) * 100
              return (
                <div
                  key={index}
                  className="line-chart-point"
                  style={{
                    left: `${left}%`,
                    bottom: `${height}%`,
                  }}
                >
                  <div className="line-chart-dot"></div>
                  <span className="line-chart-label">{point.month}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">CSS Pie Chart</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Circular progress indicators using CSS conic gradients. Great for displaying percentages and statistics.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {chartData.slice(0, 3).map((item, index) => {
            const colorMap: { [key: string]: string } = {
              'bg-blue-500': '#3b82f6',
              'bg-purple-500': '#a855f7',
              'bg-green-500': '#22c55e',
              'bg-pink-500': '#ec4899',
              'bg-yellow-500': '#eab308',
            }
            const color = colorMap[item.color] || '#3b82f6'
            return (
              <div key={index} className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div 
                    className="pie-chart" 
                    style={{ 
                      '--percentage': item.value,
                      '--color': color
                    } as React.CSSProperties}
                  >
                    <div className="pie-chart-inner">
                      <span className="text-2xl font-bold text-white">{item.value}%</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 font-medium">{item.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Components Section
const ComponentsSection = ({ 
  setIsModalOpen, 
  setIsDropdownOpen, 
  isDropdownOpen 
}: { 
  setIsModalOpen: (open: boolean) => void
  setIsDropdownOpen: (open: boolean) => void
  isDropdownOpen: boolean
}) => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null)

  return (
    <div className="space-y-8">
      {/* Buttons */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Button Variants</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Multiple button styles with hover effects, gradients, and animations. All built with CSS utility classes.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="btn-primary">Primary</button>
          <button className="btn-secondary">Secondary</button>
          <button className="btn-outline">Outline</button>
          <button className="btn-gradient">Gradient</button>
          <button className="btn-icon">
            <FaCheck /> Icon
          </button>
          <button className="btn-3d">3D Button</button>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Badges & Tags</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Status indicators, labels, and tags for categorizing content. Fully customizable with CSS.
        </p>
        <div className="flex flex-wrap gap-3">
          <span className="badge badge-primary">Primary</span>
          <span className="badge badge-success">Success</span>
          <span className="badge badge-warning">Warning</span>
          <span className="badge badge-error">Error</span>
          <span className="badge badge-info">Info</span>
          <span className="badge badge-gradient">Gradient</span>
        </div>
      </div>

      {/* Cards */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Card Components</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Flexible card layouts with hover effects, shadows, and glassmorphism styling.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="toolkit-card">
            <h4 className="text-lg font-bold mb-2">Standard Card</h4>
            <p className="text-gray-400 text-sm">Card with hover effects</p>
          </div>
          <div className="toolkit-card toolkit-card-gradient">
            <h4 className="text-lg font-bold mb-2">Gradient Card</h4>
            <p className="text-gray-400 text-sm">Card with gradient background</p>
          </div>
          <div className="toolkit-card toolkit-card-border">
            <h4 className="text-lg font-bold mb-2">Animated Border</h4>
            <p className="text-gray-400 text-sm">Card with animated border</p>
          </div>
        </div>
      </div>

      {/* Dropdown */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Dropdown Menu</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Custom dropdown menus with smooth animations and hover effects.
        </p>
        <div className="relative inline-block">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="btn-primary flex items-center gap-2"
          >
            Select Option <FaChevronDown className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="dropdown-menu"
              >
                <a href="#" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>Option 1</a>
                <a href="#" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>Option 2</a>
                <a href="#" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>Option 3</a>
                <a href="#" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>Option 4</a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Accordion */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Accordion Component</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Collapsible content sections with smooth animations. Perfect for FAQs and organized information.
        </p>
        <div className="space-y-2">
          {[1, 2, 3].map((item) => (
            <div key={item} className="accordion-item">
              <button
                className="accordion-header"
                onClick={() => setActiveAccordion(activeAccordion === item ? null : item)}
              >
                <span>Accordion Item {item}</span>
                <span className={`accordion-icon ${activeAccordion === item ? 'open' : ''}`}>+</span>
              </button>
              <div className={`accordion-content ${activeAccordion === item ? 'open' : ''}`}>
                <p className="text-gray-400">
                  This is the content for accordion item {item}. It expands and collapses smoothly with CSS transitions.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tooltips */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Tooltips</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Hover tooltips with CSS-only implementation. No JavaScript required for basic tooltip functionality.
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="tooltip-container">
            <button className="btn-primary">Hover for Tooltip</button>
            <div className="tooltip">This is a tooltip message</div>
          </div>
          <div className="tooltip-container tooltip-top">
            <button className="btn-secondary">Top Tooltip</button>
            <div className="tooltip">Tooltip on top</div>
          </div>
          <div className="tooltip-container tooltip-left">
            <button className="btn-outline">Left Tooltip</button>
            <div className="tooltip">Tooltip on left</div>
          </div>
        </div>
      </div>

      {/* Modal Trigger */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Modal Component</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Overlay modals with backdrop blur and smooth animations. Click the button to see it in action.
        </p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-gradient"
        >
          Open Modal
        </button>
      </div>
    </div>
  )
}

// Glassmorphism Section
const GlassmorphismSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Glassmorphism Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Modern glassmorphism design using backdrop filters, transparency, and blur effects. Creates a frosted glass appearance.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="glass-card glass-card-light">
            <h4 className="text-lg font-bold mb-2">Light Glass</h4>
            <p className="text-gray-300 text-sm">Subtle glass effect</p>
          </div>
          <div className="glass-card glass-card-medium">
            <h4 className="text-lg font-bold mb-2">Medium Glass</h4>
            <p className="text-gray-300 text-sm">Moderate blur effect</p>
          </div>
          <div className="glass-card glass-card-heavy">
            <h4 className="text-lg font-bold mb-2">Heavy Glass</h4>
            <p className="text-gray-300 text-sm">Strong blur effect</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Glassmorphism Cards with Gradients</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Glass cards with gradient backgrounds and animated borders.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass-card glass-card-gradient-1">
            <h4 className="text-xl font-bold mb-2">Blue Gradient</h4>
            <p className="text-gray-200">Glass card with blue gradient</p>
          </div>
          <div className="glass-card glass-card-gradient-2">
            <h4 className="text-xl font-bold mb-2">Purple Gradient</h4>
            <p className="text-gray-200">Glass card with purple gradient</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// 3D Effects Section
const ThreeDEffectsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">3D Transform Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          CSS 3D transforms for creating depth, perspective, and interactive 3D effects.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card-3d card-3d-rotate">
            <div className="card-3d-inner">
              <h4 className="text-lg font-bold">3D Rotate</h4>
              <p className="text-sm text-gray-300">Hover to rotate</p>
            </div>
          </div>
          <div className="card-3d card-3d-flip">
            <div className="card-3d-front">
              <h4 className="text-lg font-bold">Front</h4>
            </div>
            <div className="card-3d-back">
              <h4 className="text-lg font-bold">Back</h4>
            </div>
          </div>
          <div className="card-3d card-3d-tilt">
            <div className="card-3d-inner">
              <h4 className="text-lg font-bold">3D Tilt</h4>
              <p className="text-sm text-gray-300">Mouse tracking</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">3D Cube</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Pure CSS 3D cube using transforms and perspective.
        </p>
        <div className="flex justify-center">
          <div className="cube-container">
            <div className="cube">
              <div className="cube-face cube-front">Front</div>
              <div className="cube-face cube-back">Back</div>
              <div className="cube-face cube-right">Right</div>
              <div className="cube-face cube-left">Left</div>
              <div className="cube-face cube-top">Top</div>
              <div className="cube-face cube-bottom">Bottom</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Animations Section
const AnimationsSection = () => {
  return (
    <div className="space-y-8">
      {/* Loading Spinners */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Loading Animations</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Pure CSS loading spinners and animations. Lightweight and performant alternatives to JavaScript-based loaders.
        </p>
        <div className="flex flex-wrap gap-8 justify-center">
          <div className="spinner spinner-primary"></div>
          <div className="spinner spinner-pulse"></div>
          <div className="spinner spinner-bounce"></div>
          <div className="spinner spinner-wave"></div>
          <div className="spinner spinner-dots"></div>
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Progress Indicators</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Animated progress bars with different styles. Great for showing loading states and completion percentages.
        </p>
        <div className="space-y-4">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '75%' }}></div>
          </div>
          <div className="progress-bar progress-bar-striped">
            <div className="progress-fill" style={{ width: '60%' }}></div>
          </div>
          <div className="progress-bar progress-bar-gradient">
            <div className="progress-fill" style={{ width: '90%' }}></div>
          </div>
        </div>
      </div>

      {/* Hover Effects */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Hover Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Interactive hover effects using CSS transforms, transitions, and pseudo-elements.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="hover-effect hover-lift">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Lift Effect</p>
            </div>
          </div>
          <div className="hover-effect hover-glow">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Glow Effect</p>
            </div>
          </div>
          <div className="hover-effect hover-rotate">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Rotate Effect</p>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframe Animations */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Keyframe Animations</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Custom CSS keyframe animations for continuous motion effects.
        </p>
        <div className="flex flex-wrap gap-6 justify-center">
          <div className="animated-box animate-slide"></div>
          <div className="animated-box animate-rotate"></div>
          <div className="animated-box animate-pulse-custom"></div>
          <div className="animated-box animate-bounce-custom"></div>
          <div className="animated-box animate-shake"></div>
        </div>
      </div>
    </div>
  )
}

// Forms Section
const FormsSection = ({ switchState, setSwitchState }: { switchState: boolean; setSwitchState: (val: boolean) => void }) => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Form Inputs</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Modern form inputs with floating labels, focus effects, and validation states.
        </p>
        <div className="space-y-4 max-w-md">
          <div className="input-group">
            <input type="text" className="input-field" placeholder=" " />
            <label className="input-label">Username</label>
          </div>
          <div className="input-group">
            <input type="email" className="input-field" placeholder=" " />
            <label className="input-label">Email</label>
          </div>
          <div className="input-group">
            <input type="password" className="input-field" placeholder=" " />
            <label className="input-label">Password</label>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Toggle Switch</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Custom toggle switches with smooth animations and state indicators.
        </p>
        <div className="flex items-center gap-4">
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={switchState}
              onChange={(e) => setSwitchState(e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
          <span className="text-gray-300">{switchState ? 'Enabled' : 'Disabled'}</span>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Checkbox & Radio</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Custom styled checkboxes and radio buttons with animations.
        </p>
        <div className="space-y-4">
          <label className="checkbox-custom">
            <input type="checkbox" />
            <span className="checkbox-checkmark"></span>
            <span className="ml-2">Checkbox Option 1</span>
          </label>
          <label className="checkbox-custom">
            <input type="checkbox" defaultChecked />
            <span className="checkbox-checkmark"></span>
            <span className="ml-2">Checkbox Option 2</span>
          </label>
          <label className="radio-custom">
            <input type="radio" name="radio" />
            <span className="radio-dot"></span>
            <span className="ml-2">Radio Option 1</span>
          </label>
          <label className="radio-custom">
            <input type="radio" name="radio" defaultChecked />
            <span className="radio-dot"></span>
            <span className="ml-2">Radio Option 2</span>
          </label>
        </div>
      </div>
    </div>
  )
}

// Text Effects Section
const TextEffectsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Advanced Text Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Stunning text effects using pure CSS including glitch, neon, gradient animations, and more.
        </p>
        <div className="space-y-8">
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Gradient Animated Text</h4>
            <div className="text-gradient-animated text-5xl font-bold">Raminder Jangao</div>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Neon Glow Text</h4>
            <div className="text-neon text-4xl font-bold">NEON TEXT</div>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Glitch Effect</h4>
            <div className="text-glitch text-4xl font-bold">GLITCH</div>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">3D Text</h4>
            <div className="text-3d text-4xl font-bold">3D TEXT</div>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Shine Effect</h4>
            <div className="text-shine text-4xl font-bold">SHINE</div>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Wave Text</h4>
            <div className="text-wave text-3xl font-bold">
              {'WAVE TEXT'.split('').map((char, i) => (
                <span key={i} style={{ display: 'inline-block' }}>{char === ' ' ? '\u00A0' : char}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Neumorphism Section
const NeumorphismSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Neumorphism Design</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Soft, extruded design style using shadows to create depth. Perfect for modern, minimalist interfaces.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="neumorphism neumorphism-flat">
            <h4 className="text-lg font-bold mb-2">Flat</h4>
            <p className="text-sm text-gray-400">Subtle depth</p>
          </div>
          <div className="neumorphism neumorphism-pressed">
            <h4 className="text-lg font-bold mb-2">Pressed</h4>
            <p className="text-sm text-gray-400">Inset effect</p>
          </div>
          <div className="neumorphism neumorphism-convex">
            <h4 className="text-lg font-bold mb-2">Convex</h4>
            <p className="text-sm text-gray-400">Raised effect</p>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Neumorphic Buttons</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Interactive buttons with neumorphic styling.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="btn-neumorphism">Button</button>
          <button className="btn-neumorphism-pressed">Pressed</button>
          <button className="btn-neumorphism-convex">Convex</button>
        </div>
      </div>
    </div>
  )
}

// Gradients Section
const GradientsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Advanced Gradients</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Beautiful gradient patterns and effects using CSS gradients, conic gradients, and animations.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="gradient-box gradient-mesh">
            <div className="p-6 text-center">
              <h4 className="text-lg font-bold mb-2">Mesh Gradient</h4>
              <p className="text-sm">Animated mesh pattern</p>
            </div>
          </div>
          <div className="gradient-box gradient-radial">
            <div className="p-6 text-center">
              <h4 className="text-lg font-bold mb-2">Radial Gradient</h4>
              <p className="text-sm">Circular gradient</p>
            </div>
          </div>
          <div className="gradient-box gradient-conic">
            <div className="p-6 text-center">
              <h4 className="text-lg font-bold mb-2">Conic Gradient</h4>
              <p className="text-sm">Rotating colors</p>
            </div>
          </div>
          <div className="gradient-box gradient-animated">
            <div className="p-6 text-center">
              <h4 className="text-lg font-bold mb-2">Animated Gradient</h4>
              <p className="text-sm">Moving gradient</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Gradient Patterns</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Repeating gradient patterns for backgrounds and textures.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="gradient-pattern pattern-stripes h-32 rounded-lg"></div>
          <div className="gradient-pattern pattern-dots h-32 rounded-lg"></div>
          <div className="gradient-pattern pattern-grid h-32 rounded-lg"></div>
        </div>
      </div>
    </div>
  )
}

// Morphing Shapes Section
const MorphingShapesSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Morphing Shapes</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Animated shapes that morph between different forms using CSS clip-path and border-radius animations.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="morphing-shape shape-blob"></div>
          <div className="morphing-shape shape-wave"></div>
          <div className="morphing-shape shape-pulse"></div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Clip Path Shapes</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Complex shapes created using CSS clip-path property.
        </p>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="clip-shape clip-star"></div>
          <div className="clip-shape clip-hexagon"></div>
          <div className="clip-shape clip-diamond"></div>
          <div className="clip-shape clip-arrow"></div>
        </div>
      </div>
    </div>
  )
}

// Image Filters Section
const ImageFiltersSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">CSS Image Filters</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Apply various filters to images using CSS filter property. No image editing required!
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="filter-demo">
            <div className="filter-box filter-blur bg-gradient-to-br from-blue-500 to-purple-500"></div>
            <p className="text-center mt-2 text-sm text-gray-300">Blur</p>
          </div>
          <div className="filter-demo">
            <div className="filter-box filter-brightness bg-gradient-to-br from-green-500 to-teal-500"></div>
            <p className="text-center mt-2 text-sm text-gray-300">Brightness</p>
          </div>
          <div className="filter-demo">
            <div className="filter-box filter-contrast bg-gradient-to-br from-pink-500 to-red-500"></div>
            <p className="text-center mt-2 text-sm text-gray-300">Contrast</p>
          </div>
          <div className="filter-demo">
            <div className="filter-box filter-saturate bg-gradient-to-br from-yellow-500 to-orange-500"></div>
            <p className="text-center mt-2 text-sm text-gray-300">Saturate</p>
          </div>
          <div className="filter-demo">
            <div className="filter-box filter-grayscale bg-gradient-to-br from-purple-500 to-indigo-500"></div>
            <p className="text-center mt-2 text-sm text-gray-300">Grayscale</p>
          </div>
          <div className="filter-demo">
            <div className="filter-box filter-sepia bg-gradient-to-br from-cyan-500 to-blue-500"></div>
            <p className="text-center mt-2 text-sm text-gray-300">Sepia</p>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Filter Combinations</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Combine multiple filters for unique effects.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="filter-demo">
            <div className="filter-box filter-combo-1 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500"></div>
            <p className="text-center mt-2 text-sm text-gray-300">Vintage</p>
          </div>
          <div className="filter-demo">
            <div className="filter-box filter-combo-2 bg-gradient-to-br from-green-500 via-teal-500 to-cyan-500"></div>
            <p className="text-center mt-2 text-sm text-gray-300">Cyberpunk</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Shadows & Lighting Section
const ShadowsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Advanced Shadow Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Beautiful shadow effects including colored shadows, inner shadows, multiple shadows, and animated shadows.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="shadow-demo shadow-colored">
            <h4 className="text-lg font-bold mb-2">Colored Shadow</h4>
            <p className="text-sm text-gray-300">Blue glow effect</p>
          </div>
          <div className="shadow-demo shadow-inner">
            <h4 className="text-lg font-bold mb-2">Inner Shadow</h4>
            <p className="text-sm text-gray-300">Inset shadow</p>
          </div>
          <div className="shadow-demo shadow-multiple">
            <h4 className="text-lg font-bold mb-2">Multiple Shadows</h4>
            <p className="text-sm text-gray-300">Layered depth</p>
          </div>
          <div className="shadow-demo shadow-animated">
            <h4 className="text-lg font-bold mb-2">Animated Shadow</h4>
            <p className="text-sm text-gray-300">Pulsing glow</p>
          </div>
          <div className="shadow-demo shadow-neon">
            <h4 className="text-lg font-bold mb-2">Neon Shadow</h4>
            <p className="text-sm text-gray-300">Glowing effect</p>
          </div>
          <div className="shadow-demo shadow-soft">
            <h4 className="text-lg font-bold mb-2">Soft Shadow</h4>
            <p className="text-sm text-gray-300">Subtle depth</p>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Lighting Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          CSS lighting effects using gradients and shadows to create depth and dimension.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="lighting-demo lighting-top">
            <h4 className="text-lg font-bold mb-2">Top Light</h4>
            <p className="text-sm text-gray-300">Light from above</p>
          </div>
          <div className="lighting-demo lighting-side">
            <h4 className="text-lg font-bold mb-2">Side Light</h4>
            <p className="text-sm text-gray-300">Light from side</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Backgrounds Section
const BackgroundsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Animated Backgrounds</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Dynamic background patterns and animations using pure CSS.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-animated bg-moving-gradient h-48 rounded-xl p-6 flex items-center justify-center">
            <h4 className="text-lg font-bold text-white">Moving Gradient</h4>
          </div>
          <div className="bg-animated bg-particles h-48 rounded-xl p-6 flex items-center justify-center">
            <h4 className="text-lg font-bold text-white">Particle Effect</h4>
          </div>
          <div className="bg-animated bg-waves h-48 rounded-xl p-6 flex items-center justify-center">
            <h4 className="text-lg font-bold text-white">Wave Pattern</h4>
          </div>
          <div className="bg-animated bg-grid-animated h-48 rounded-xl p-6 flex items-center justify-center">
            <h4 className="text-lg font-bold text-white">Animated Grid</h4>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Background Patterns</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Repeating patterns and textures for backgrounds.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-pattern pattern-diagonal h-32 rounded-lg"></div>
          <div className="bg-pattern pattern-checkerboard h-32 rounded-lg"></div>
          <div className="bg-pattern pattern-circles h-32 rounded-lg"></div>
        </div>
      </div>
    </div>
  )
}

// Transitions Section
const TransitionsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Advanced Transitions</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Smooth and impressive transition effects for interactive elements.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="transition-demo transition-slide">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Slide Transition</p>
            </div>
          </div>
          <div className="transition-demo transition-fade">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Fade Transition</p>
            </div>
          </div>
          <div className="transition-demo transition-scale">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Scale Transition</p>
            </div>
          </div>
          <div className="transition-demo transition-rotate">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Rotate Transition</p>
            </div>
          </div>
          <div className="transition-demo transition-bounce">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Bounce Transition</p>
            </div>
          </div>
          <div className="transition-demo transition-elastic">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <p className="text-white font-medium">Elastic Transition</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Button Transitions</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Advanced button transition effects on hover and click.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="btn-transition btn-fill">Fill Effect</button>
          <button className="btn-transition btn-slide">Slide Effect</button>
          <button className="btn-transition btn-underline">Underline</button>
          <button className="btn-transition btn-shimmer">Shimmer</button>
        </div>
      </div>
    </div>
  )
}

// Loading States Section
const LoadingStatesSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Skeleton Loaders</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Skeleton loading states for content placeholders. Perfect for improving perceived performance.
        </p>
        <div className="space-y-4">
          <div className="skeleton-card">
            <div className="skeleton skeleton-avatar"></div>
            <div className="skeleton-content">
              <div className="skeleton skeleton-title"></div>
              <div className="skeleton skeleton-text"></div>
              <div className="skeleton skeleton-text short"></div>
            </div>
          </div>
          <div className="skeleton-card">
            <div className="skeleton skeleton-image"></div>
            <div className="skeleton-content">
              <div className="skeleton skeleton-title"></div>
              <div className="skeleton skeleton-text"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Advanced Loading Animations</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Creative loading animations beyond simple spinners.
        </p>
        <div className="flex flex-wrap gap-8 justify-center">
          <div className="loader loader-dots"></div>
          <div className="loader loader-bars"></div>
          <div className="loader loader-ripple"></div>
          <div className="loader loader-orbit"></div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Progress Indicators</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Various progress indicator styles for different use cases.
        </p>
        <div className="space-y-4">
          <div className="progress-indicator progress-linear">
            <div className="progress-fill" style={{ width: '75%' }}></div>
          </div>
          <div className="progress-indicator progress-circular">
            <div className="progress-circle" style={{ '--progress': '60' } as React.CSSProperties}></div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Border Effects Section
const BorderEffectsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Animated Borders</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Creative border animations using CSS gradients, pseudo-elements, and animations.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border-effect border-gradient">
            <div className="p-6 bg-gray-700/50 rounded-lg">
              <h4 className="text-lg font-bold mb-2">Gradient Border</h4>
              <p className="text-sm text-gray-300">Animated gradient</p>
            </div>
          </div>
          <div className="border-effect border-dashed-animated">
            <div className="p-6 bg-gray-700/50 rounded-lg">
              <h4 className="text-lg font-bold mb-2">Dashed Border</h4>
              <p className="text-sm text-gray-300">Moving dashes</p>
            </div>
          </div>
          <div className="border-effect border-glow">
            <div className="p-6 bg-gray-700/50 rounded-lg">
              <h4 className="text-lg font-bold mb-2">Glow Border</h4>
              <p className="text-sm text-gray-300">Pulsing glow</p>
            </div>
          </div>
          <div className="border-effect border-corner">
            <div className="p-6 bg-gray-700/50 rounded-lg">
              <h4 className="text-lg font-bold mb-2">Corner Border</h4>
              <p className="text-sm text-gray-300">Animated corners</p>
            </div>
          </div>
          <div className="border-effect border-double">
            <div className="p-6 bg-gray-700/50 rounded-lg">
              <h4 className="text-lg font-bold mb-2">Double Border</h4>
              <p className="text-sm text-gray-300">Layered effect</p>
            </div>
          </div>
          <div className="border-effect border-shimmer">
            <div className="p-6 bg-gray-700/50 rounded-lg">
              <h4 className="text-lg font-bold mb-2">Shimmer Border</h4>
              <p className="text-sm text-gray-300">Shining effect</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Advanced Cards Section
const AdvancedCardsSection = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null)
  
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Flip Cards</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Cards that flip on hover to reveal content on the back.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className={`flip-card ${flippedCard === num ? 'flipped' : ''}`}
              onMouseEnter={() => setFlippedCard(num)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <div className="flip-card-inner">
                <div className="flip-card-front bg-gradient-to-br from-blue-500 to-purple-500 p-6 rounded-xl flex items-center justify-center">
                  <h4 className="text-xl font-bold text-white">Front {num}</h4>
                </div>
                <div className="flip-card-back bg-gradient-to-br from-purple-500 to-pink-500 p-6 rounded-xl flex items-center justify-center">
                  <h4 className="text-xl font-bold text-white">Back {num}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Reveal Cards</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Cards with content that reveals on hover.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="reveal-card">
            <div className="reveal-card-front">
              <h4 className="text-lg font-bold mb-2">Hover to Reveal</h4>
              <p className="text-sm text-gray-300">Card content</p>
            </div>
            <div className="reveal-card-back">
              <p className="text-sm">Hidden content revealed on hover!</p>
            </div>
          </div>
          <div className="reveal-card reveal-card-slide">
            <div className="reveal-card-front">
              <h4 className="text-lg font-bold mb-2">Slide Reveal</h4>
              <p className="text-sm text-gray-300">Card content</p>
            </div>
            <div className="reveal-card-back">
              <p className="text-sm">Content slides in on hover!</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Hover Card Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Advanced card hover effects with transforms and overlays.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="hover-card hover-card-lift">
            <h4 className="text-lg font-bold mb-2">Lift Effect</h4>
            <p className="text-sm text-gray-300">Hover to lift</p>
          </div>
          <div className="hover-card hover-card-tilt">
            <h4 className="text-lg font-bold mb-2">Tilt Effect</h4>
            <p className="text-sm text-gray-300">3D tilt on hover</p>
          </div>
          <div className="hover-card hover-card-overlay">
            <h4 className="text-lg font-bold mb-2">Overlay Effect</h4>
            <p className="text-sm text-gray-300">Gradient overlay</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Navigation Effects Section
const NavigationEffectsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Menu Animations</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Advanced navigation menu effects and animations.
        </p>
        <nav className="nav-demo">
          <a href="#" className="nav-link nav-link-underline">Home</a>
          <a href="#" className="nav-link nav-link-slide">About</a>
          <a href="#" className="nav-link nav-link-fill">Services</a>
          <a href="#" className="nav-link nav-link-circle">Contact</a>
        </nav>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Breadcrumbs</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Styled breadcrumb navigation with separators.
        </p>
        <div className="breadcrumb">
          <a href="#" className="breadcrumb-item">Home</a>
          <span className="breadcrumb-separator">/</span>
          <a href="#" className="breadcrumb-item">Category</a>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-item active">Current</span>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Tab Navigation</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Animated tab navigation with sliding indicator.
        </p>
        <div className="tabs-nav">
          <button className="tab-item active">Tab 1</button>
          <button className="tab-item">Tab 2</button>
          <button className="tab-item">Tab 3</button>
        </div>
      </div>
    </div>
  )
}

// Scroll Effects Section
const ScrollEffectsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Scroll Animations</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Elements that animate as you scroll. Scroll down to see effects!
        </p>
        <div className="space-y-8">
          <div className="scroll-fade-in p-6 bg-gray-700/50 rounded-lg">
            <h4 className="text-lg font-bold mb-2">Fade In</h4>
            <p className="text-sm text-gray-300">Fades in on scroll</p>
          </div>
          <div className="scroll-slide-up p-6 bg-gray-700/50 rounded-lg">
            <h4 className="text-lg font-bold mb-2">Slide Up</h4>
            <p className="text-sm text-gray-300">Slides up on scroll</p>
          </div>
          <div className="scroll-scale p-6 bg-gray-700/50 rounded-lg">
            <h4 className="text-lg font-bold mb-2">Scale</h4>
            <p className="text-sm text-gray-300">Scales on scroll</p>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Scroll Progress</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Visual indicators for scroll progress.
        </p>
        <div className="scroll-progress-container">
          <div className="scroll-progress-bar"></div>
        </div>
      </div>
    </div>
  )
}

// Particle Effects Section
const ParticleEffectsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">CSS Particle Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Pure CSS particle effects using pseudo-elements and animations. No JavaScript required!
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="particle-container particle-stars h-48 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <h4 className="text-lg font-bold text-white z-10">Stars</h4>
            </div>
          </div>
          <div className="particle-container particle-dots h-48 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <h4 className="text-lg font-bold text-white z-10">Floating Dots</h4>
            </div>
          </div>
          <div className="particle-container particle-bubbles h-48 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <h4 className="text-lg font-bold text-white z-10">Bubbles</h4>
            </div>
          </div>
          <div className="particle-container particle-sparkles h-48 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <h4 className="text-lg font-bold text-white z-10">Sparkles</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Layouts Section
const LayoutsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">CSS Grid Layouts</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Advanced grid layouts using CSS Grid with responsive patterns and auto-fit/auto-fill.
        </p>
        <div className="grid-layout grid-auto-fit">
          <div className="grid-item">1</div>
          <div className="grid-item">2</div>
          <div className="grid-item">3</div>
          <div className="grid-item">4</div>
          <div className="grid-item">5</div>
          <div className="grid-item">6</div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Flexbox Patterns</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Creative flexbox layouts for modern web design.
        </p>
        <div className="flex-layout flex-center">
          <div className="flex-item">Centered</div>
        </div>
        <div className="flex-layout flex-space-between mt-4">
          <div className="flex-item">Start</div>
          <div className="flex-item">End</div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Masonry Layout</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Pinterest-style masonry layout using CSS Grid.
        </p>
        <div className="masonry-layout">
          <div className="masonry-item" style={{ height: '120px' }}>1</div>
          <div className="masonry-item" style={{ height: '80px' }}>2</div>
          <div className="masonry-item" style={{ height: '150px' }}>3</div>
          <div className="masonry-item" style={{ height: '100px' }}>4</div>
          <div className="masonry-item" style={{ height: '90px' }}>5</div>
          <div className="masonry-item" style={{ height: '130px' }}>6</div>
        </div>
      </div>
    </div>
  )
}

// Blend Modes Section
const BlendModesSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">CSS Blend Modes</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Mix-blend-mode and background-blend-mode for creative color mixing effects.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="blend-demo blend-multiply">
            <div className="blend-overlay bg-blue-500"></div>
            <div className="blend-content">
              <h4 className="text-lg font-bold">Multiply</h4>
            </div>
          </div>
          <div className="blend-demo blend-screen">
            <div className="blend-overlay bg-purple-500"></div>
            <div className="blend-content">
              <h4 className="text-lg font-bold">Screen</h4>
            </div>
          </div>
          <div className="blend-demo blend-overlay">
            <div className="blend-overlay bg-pink-500"></div>
            <div className="blend-content">
              <h4 className="text-lg font-bold">Overlay</h4>
            </div>
          </div>
          <div className="blend-demo blend-difference">
            <div className="blend-overlay bg-green-500"></div>
            <div className="blend-content">
              <h4 className="text-lg font-bold">Difference</h4>
            </div>
          </div>
          <div className="blend-demo blend-exclusion">
            <div className="blend-overlay bg-yellow-500"></div>
            <div className="blend-content">
              <h4 className="text-lg font-bold">Exclusion</h4>
            </div>
          </div>
          <div className="blend-demo blend-color-dodge">
            <div className="blend-overlay bg-cyan-500"></div>
            <div className="blend-content">
              <h4 className="text-lg font-bold">Color Dodge</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Mask Effects Section
const MaskEffectsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">CSS Mask Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Advanced masking effects using CSS mask-image and mask properties for creative reveals.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="mask-demo mask-gradient">
            <div className="mask-content bg-gradient-to-br from-blue-500 to-purple-500 h-32 rounded-xl flex items-center justify-center">
              <h4 className="text-lg font-bold text-white">Gradient Mask</h4>
            </div>
          </div>
          <div className="mask-demo mask-radial">
            <div className="mask-content bg-gradient-to-br from-pink-500 to-red-500 h-32 rounded-xl flex items-center justify-center">
              <h4 className="text-lg font-bold text-white">Radial Mask</h4>
            </div>
          </div>
          <div className="mask-demo mask-text">
            <div className="mask-content-text bg-gradient-to-br from-green-500 to-teal-500 h-32 rounded-xl flex items-center justify-center">
              <h4 className="text-4xl font-bold">TEXT MASK</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Typography Section
const TypographySection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Advanced Typography</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Creative typography effects using CSS text properties, transforms, and animations.
        </p>
        <div className="space-y-6">
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Letter Spacing</h4>
            <div className="typography-demo typo-spacing text-4xl font-bold">SPACED TEXT</div>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Text Transform</h4>
            <div className="typography-demo typo-transform text-3xl">Transformed Text</div>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Text Stroke</h4>
            <div className="typography-demo typo-stroke text-4xl font-bold">STROKED</div>
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-300 mb-4">Text Shadow Multiple</h4>
            <div className="typography-demo typo-shadow-multi text-3xl font-bold">LAYERED</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Interactive Section
const InteractiveSection = () => {
  const [rippleActive, setRippleActive] = useState(false)
  
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Interactive Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Advanced interactive effects using CSS :active, :focus, and pseudo-elements.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <button className="btn-ripple" onClick={() => setRippleActive(!rippleActive)}>
            Ripple Effect
          </button>
          <button className="btn-magnetic">Magnetic Button</button>
          <button className="btn-splash">Splash Effect</button>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Focus States</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Beautiful focus indicators for accessibility and UX.
        </p>
        <div className="space-y-4 max-w-md">
          <input type="text" className="input-focus" placeholder="Focus me" />
          <button className="btn-focus">Focus Button</button>
        </div>
      </div>
    </div>
  )
}

// Responsive Section
const ResponsiveSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Responsive Patterns</h3>
        <p className="text-gray-400 mb-6 text-sm">
          CSS patterns that adapt beautifully to different screen sizes using media queries and container queries.
        </p>
        <div className="responsive-demo">
          <div className="responsive-item">Responsive Item 1</div>
          <div className="responsive-item">Responsive Item 2</div>
          <div className="responsive-item">Responsive Item 3</div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Fluid Typography</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Text that scales smoothly between breakpoints using clamp() and viewport units.
        </p>
        <div className="fluid-text">
          <h1 className="fluid-heading">Fluid Heading</h1>
          <p className="fluid-body">This text scales smoothly with the viewport size.</p>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Container Queries</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Elements that respond to their container size, not just viewport.
        </p>
        <div className="container-query-demo">
          <div className="container-item">Container Item</div>
        </div>
      </div>
    </div>
  )
}

// Overlays Section
const OverlaysSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Overlay Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Beautiful overlay effects using CSS ::before and ::after pseudo-elements.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="overlay-demo overlay-gradient">
            <div className="overlay-content">
              <h4 className="text-lg font-bold mb-2">Gradient Overlay</h4>
              <p className="text-sm">Dark gradient</p>
            </div>
          </div>
          <div className="overlay-demo overlay-blur">
            <div className="overlay-content">
              <h4 className="text-lg font-bold mb-2">Blur Overlay</h4>
              <p className="text-sm">Backdrop blur</p>
            </div>
          </div>
          <div className="overlay-demo overlay-color">
            <div className="overlay-content">
              <h4 className="text-lg font-bold mb-2">Color Overlay</h4>
              <p className="text-sm">Tinted overlay</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Hover Overlays</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Overlays that appear on hover with smooth transitions.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="overlay-hover overlay-hover-slide">
            <div className="overlay-hover-content">
              <h4 className="text-xl font-bold mb-2">Slide Overlay</h4>
              <p>Content slides in on hover</p>
            </div>
          </div>
          <div className="overlay-hover overlay-hover-fade">
            <div className="overlay-hover-content">
              <h4 className="text-xl font-bold mb-2">Fade Overlay</h4>
              <p>Content fades in on hover</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Hover Effects Section
const HoverEffectsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Advanced Hover Effects</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Creative hover effects that enhance user interaction and visual appeal.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="hover-effect hover-lift">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <h4 className="text-white font-medium">Lift Effect</h4>
            </div>
          </div>
          <div className="hover-effect hover-glow">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <h4 className="text-white font-medium">Glow Effect</h4>
            </div>
          </div>
          <div className="hover-effect hover-rotate">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <h4 className="text-white font-medium">Rotate</h4>
            </div>
          </div>
          <div className="hover-effect hover-scale">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <h4 className="text-white font-medium">Scale</h4>
            </div>
          </div>
          <div className="hover-effect hover-slide">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <h4 className="text-white font-medium">Slide</h4>
            </div>
          </div>
          <div className="hover-effect hover-border">
            <div className="p-6 bg-gray-700/50 rounded-lg text-center">
              <h4 className="text-white font-medium">Border</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Button Variants Section
const ButtonVariantsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Button Variants</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Diverse button styles and variants for different use cases.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="btn-variant btn-primary">Primary</button>
          <button className="btn-variant btn-secondary">Secondary</button>
          <button className="btn-variant btn-outline">Outline</button>
          <button className="btn-variant btn-ghost">Ghost</button>
          <button className="btn-variant btn-gradient">Gradient</button>
          <button className="btn-variant btn-neon">Neon</button>
          <button className="btn-variant btn-3d">3D Button</button>
          <button className="btn-variant btn-icon">Icon Button</button>
        </div>
      </div>
    </div>
  )
}

// Badges Section
const BadgesSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Badge Styles</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Various badge styles for notifications, labels, and status indicators.
        </p>
        <div className="flex flex-wrap gap-4 items-center">
          <span className="badge badge-primary">Primary</span>
          <span className="badge badge-success">Success</span>
          <span className="badge badge-warning">Warning</span>
          <span className="badge badge-error">Error</span>
          <span className="badge badge-info">Info</span>
          <span className="badge badge-pill">Pill Badge</span>
          <span className="badge badge-outline">Outline</span>
          <span className="badge badge-dot">Dot Badge</span>
        </div>
      </div>
    </div>
  )
}

// Tooltips Section
const TooltipsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Tooltip Styles</h3>
        <p className="text-gray-400 mb-6 text-sm">
          CSS-only tooltips that appear on hover with various positioning options.
        </p>
        <div className="flex flex-wrap gap-8 justify-center">
          <div className="tooltip-wrapper tooltip-top">
            <button className="px-6 py-3 bg-blue-500 rounded-lg text-white">Hover Top</button>
            <span className="tooltip">Tooltip on top</span>
          </div>
          <div className="tooltip-wrapper tooltip-bottom">
            <button className="px-6 py-3 bg-blue-500 rounded-lg text-white">Hover Bottom</button>
            <span className="tooltip">Tooltip on bottom</span>
          </div>
          <div className="tooltip-wrapper tooltip-left">
            <button className="px-6 py-3 bg-blue-500 rounded-lg text-white">Hover Left</button>
            <span className="tooltip">Tooltip on left</span>
          </div>
          <div className="tooltip-wrapper tooltip-right">
            <button className="px-6 py-3 bg-blue-500 rounded-lg text-white">Hover Right</button>
            <span className="tooltip">Tooltip on right</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Dropdowns Section
const DropdownsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Dropdown Menus</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Pure CSS dropdown menus with smooth animations.
        </p>
        <div className="flex flex-wrap gap-6">
          <div className="dropdown-css">
            <button className="dropdown-trigger">Dropdown Menu</button>
            <div className="dropdown-menu">
              <a href="#" className="dropdown-item">Item 1</a>
              <a href="#" className="dropdown-item">Item 2</a>
              <a href="#" className="dropdown-item">Item 3</a>
              <a href="#" className="dropdown-item">Item 4</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Modals Section
const ModalsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Modal Styles</h3>
        <p className="text-gray-400 mb-6 text-sm">
          CSS modal examples with backdrop and animations.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="modal-demo modal-basic">
            <div className="modal-content">
              <h4 className="text-lg font-bold mb-2">Basic Modal</h4>
              <p className="text-sm text-gray-300">Modal content example</p>
            </div>
          </div>
          <div className="modal-demo modal-glass">
            <div className="modal-content">
              <h4 className="text-lg font-bold mb-2">Glass Modal</h4>
              <p className="text-sm text-gray-300">Glassmorphism style</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Carousels Section
const CarouselsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Carousel Styles</h3>
        <p className="text-gray-400 mb-6 text-sm">
          CSS-only carousel implementations with smooth scrolling.
        </p>
        <div className="carousel-container">
          <div className="carousel-track">
            <div className="carousel-item">Item 1</div>
            <div className="carousel-item">Item 2</div>
            <div className="carousel-item">Item 3</div>
            <div className="carousel-item">Item 4</div>
            <div className="carousel-item">Item 5</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Accordions Section
const AccordionsSection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Accordion Styles</h3>
        <p className="text-gray-400 mb-6 text-sm">
          Pure CSS accordions with smooth expand/collapse animations.
        </p>
        <div className="space-y-4">
          <div className="accordion-css">
            <input type="checkbox" id="accordion-1" className="accordion-toggle" />
            <label htmlFor="accordion-1" className="accordion-header">
              Accordion Item 1
            </label>
            <div className="accordion-content">
              <p className="text-sm text-gray-300">Content for accordion item 1</p>
            </div>
          </div>
          <div className="accordion-css">
            <input type="checkbox" id="accordion-2" className="accordion-toggle" />
            <label htmlFor="accordion-2" className="accordion-header">
              Accordion Item 2
            </label>
            <div className="accordion-content">
              <p className="text-sm text-gray-300">Content for accordion item 2</p>
            </div>
          </div>
          <div className="accordion-css">
            <input type="checkbox" id="accordion-3" className="accordion-toggle" />
            <label htmlFor="accordion-3" className="accordion-header">
              Accordion Item 3
            </label>
            <div className="accordion-content">
              <p className="text-sm text-gray-300">Content for accordion item 3</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Modal Component
const Modal = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-gray-800 rounded-2xl p-8 max-w-md w-full border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <FaTimes size={24} />
        </button>
        <h3 className="text-2xl font-bold text-white mb-4">Modal Example</h3>
        <p className="text-gray-400 mb-6">
          This is a modal component built with CSS and Framer Motion. It features backdrop blur and smooth animations.
        </p>
        <div className="flex gap-4">
          <button onClick={onClose} className="btn-primary flex-1">
            Close
          </button>
          <button onClick={onClose} className="btn-outline flex-1">
            Cancel
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default CssToolkit
