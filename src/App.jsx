import { useState } from 'react'
import {
  Box, ChevronDown, CircleDot, Crosshair,
  Download, Image, Layers3, Moon, Palette, RotateCcw,
  Shirt, Sparkles, Sun, Upload, WandSparkles,
  CarFront, Map, PersonStanding, Menu
} from 'lucide-react'
import './App.css'

const navItems = [
  { label: 'Clothing', icon: Shirt },
  { label: 'Weapons', icon: Crosshair },
  { label: 'Cars', icon: CarFront },
  { label: '3D Maps', icon: Map },
  { label: 'Animations', icon: PersonStanding },
]

const tools = [
  { label: 'GTA clothing', icon: Shirt },
  { label: 'Model & 3D', icon: Box },
  { label: 'Base texture', icon: Image },
  { label: 'AI generate', icon: Sparkles },
  { label: 'Layers', icon: Layers3 },
  { label: 'Paint', icon: Palette },
  { label: 'Animated', icon: CircleDot },
]

const weaponTabs = ['Parts', 'Objects', 'Decals', 'UV + AI']
const editorTabs = ['Weapon packs', 'Weapon effects', 'Weapon skins', 'Custom YPT', 'Trails', 'Weapon names', 'Weapon features', 'Tracer', 'Muzzle effect']
const trailColors = ['#ffc400', '#f5f5f2', '#ef87b5', '#35d7ef', '#1fb8ef', '#58aef3', '#269a8b', '#e8a10a', '#f25b5b', '#3e4a59', '#1d2533']
const weaponObjects = ['Suppressor', 'Flashlight', 'Laser', 'Scope']
const decalNames = ['Dragon', 'Lightning', 'Camo', 'Hex', 'Skull', 'Striped']
const aiOptions = ['Gold', 'Carbon', 'Neon', 'Chrome', 'Matte']

const skins = [
  { id: 'dark_opium', name: 'Dark Opium', dark: '#6d4a00', light: '#f6c94a', edge: '#d49b16', grip: '#3a2a09' },
  { id: 'carbon', name: 'Carbon Black', dark: '#151923', light: '#6d7481', edge: '#2fc7d9', grip: '#090b10' },
  { id: 'crimson', name: 'Crimson Red', dark: '#5b1018', light: '#ff6b68', edge: '#e32e3a', grip: '#2d090c' },
  { id: 'arctic', name: 'Arctic Blue', dark: '#16465a', light: '#79dcf1', edge: '#35aeca', grip: '#10262e' },
  { id: 'emerald', name: 'Emerald', dark: '#17493a', light: '#63c99a', edge: '#25a66f', grip: '#0b2920' },
]

function WeaponModel({ trailColor, useTrail, skin }) {
  return (
    <div className="model-stage">
      <div className="stage-grid" />
      <svg className="weapon-model" viewBox="0 0 520 260" role="img" aria-label="Gold pistol preview">
        <defs>
          <linearGradient id="gold" x1="0" x2="1">
            <stop offset="0" stopColor={skin.dark} />
            <stop offset=".22" stopColor={skin.light} />
            <stop offset=".48" stopColor={skin.light} />
            <stop offset=".72" stopColor={skin.dark} />
            <stop offset="1" stopColor={skin.edge} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {useTrail && <line x1="310" y1="98" x2="500" y2="98" stroke={trailColor} strokeWidth="4" opacity=".7" filter="url(#glow)" />}
        <g filter="url(#glow)" transform="translate(58 22)">
          <path d="M52 75 L356 75 L385 92 L385 112 L210 112 L198 126 L120 126 L105 112 L52 112 Z" fill="url(#gold)" stroke={skin.edge} strokeWidth="3" />
          <path d="M130 108 L200 108 L196 194 L154 194 L148 158 L116 158 Z" fill="url(#gold)" stroke={skin.edge} strokeWidth="3" />
          <path d="M150 194 L196 194 L205 220 L142 220 Z" fill={skin.grip} />
          <path d="M355 75 L380 67 L399 78 L397 105 L374 112 Z" fill={skin.edge} />
          <rect x="270" y="70" width="5" height="42" rx="2" fill="#fff9bc" opacity=".75" />
          <circle cx="80" cy="94" r="18" fill="#4a350c" stroke="#f1c63b" strokeWidth="5" />
          <circle cx="80" cy="94" r="7" fill="#e8bd27" />
          <circle cx="334" cy="94" r="13" fill="#2e250d" stroke="#f1c63b" strokeWidth="4" />
          <path d="M128 140 L188 140" stroke="#604409" strokeWidth="4" />
          <path d="M123 155 L181 155" stroke="#604409" strokeWidth="4" />
          <path d="M116 170 L175 170" stroke="#604409" strokeWidth="4" />
        </g>
      </svg>
      <div className="axis-label x">X</div>
      <div className="axis-label y">Y</div>
      <div className="axis-label z">Z</div>
    </div>
  )
}

function TexturePanel({ skin }) {
  return (
    <div className="texture-panel">
      <div className="texture-surface" style={{ background: `linear-gradient(135deg,${skin.dark},${skin.light} 35%,${skin.dark} 62%,${skin.edge})` }}>
        {[...Array(54)].map((_, i) => (
          <i key={i} style={{ '--r': `${(i * 37) % 72}deg`, '--x': `${(i * 43) % 100}%`, '--y': `${(i * 29) % 100}%` }} />
        ))}
      </div>
      <div className="texture-label">procedural_weapon_advanced.metal</div>
    </div>
  )
}

function App() {
  const [activeNav, setActiveNav] = useState('Weapons')
  const [activeWeaponTab, setActiveWeaponTab] = useState('Parts')
  const [activeEditorTab, setActiveEditorTab] = useState('Trails')
  const [useTrail, setUseTrail] = useState(true)
  const [trailType, setTrailType] = useState('Smooth trail')
  const [trailPart, setTrailPart] = useState('fire')
  const [trailColor, setTrailColor] = useState(trailColors[0])
  const [activeSkin, setActiveSkin] = useState(skins[0])
  const [selectedPart, setSelectedPart] = useState('')
  const [selectedObject, setSelectedObject] = useState('')
  const [selectedDecal, setSelectedDecal] = useState('')
  const [activeTool, setActiveTool] = useState('GTA clothing')
  const [weaponName, setWeaponName] = useState('w_pi_pistolmk2_dark_opium')
  const [customYpt, setCustomYpt] = useState('weapon_pistolmk2.ypt')
  const [effectStrength, setEffectStrength] = useState(60)
  const [selectedFeatures, setSelectedFeatures] = useState(['Flashlight'])
  const [tracerWidth, setTracerWidth] = useState(4)
  const [muzzleEffect, setMuzzleEffect] = useState('Fire burst')
  const [importedFile, setImportedFile] = useState('')
  const [night, setNight] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  const exportPreset = () => {
    const preset = {
      asset: activeNav === 'Weapons' ? weaponName : `${activeNav.toLowerCase()}_asset`,
      skin: activeSkin,
      trail: { enabled: useTrail, type: trailType, part: trailPart, color: trailColor },
      weapon: {
        part: selectedPart,
        object: selectedObject,
        decal: selectedDecal,
        ypt: customYpt,
        effectStrength,
        features: selectedFeatures,
        tracerWidth,
        muzzleEffect,
        importedFile,
      },
    }
    const blob = new Blob([JSON.stringify(preset, null, 2)], { type: 'application/json' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = 'khayro-preset.json'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <main className={night ? 'studio night' : 'studio day'}>
      <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
        <div className="brand"><div className="brand-mark">K</div><div><strong>KHAYRO</strong><small>STUDIO</small></div></div>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>×</button>
        <nav className="main-nav">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={activeNav === label ? 'active' : ''} onClick={() => setActiveNav(label)}>
              <Icon size={17} /> <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="tools-label">TOOLS</div>
        <nav className="tool-nav">
          {tools.map(({ label, icon: Icon }) => (
            <button key={label} className={activeTool === label ? 'active' : ''} onClick={() => setActiveTool(label)}>
              <Icon size={16} /> <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <aside className="editor-panel">
        <button className="mobile-menu" onClick={() => setMenuOpen(true)}><Menu size={18} /></button>
        <div className="panel-heading">
          <div><small>{activeNav} A+</small><strong>{activeNav === 'Weapons' ? 'Weapon Editor' : `${activeNav} Editor`}</strong></div>
          <button className="shortcut">⌘" </button>
        </div>
        <div className="weapon-name">
          <span>?</span>
          <b>{activeNav === 'Weapons' ? weaponName : 'dark_opium_asset'}</b>
          <ChevronDown size={14} />
        </div>
        {activeNav === 'Weapons' ? (
          <>
            <div className="weapon-tabs">
              {weaponTabs.map(tab => <button key={tab} className={activeWeaponTab === tab ? 'active' : ''} onClick={() => setActiveWeaponTab(tab)}>{tab}</button>)}
            </div>
            <div className="tab-heading"><span>{activeWeaponTab === 'Parts' ? 'Select parts:' : activeWeaponTab}</span><b>{activeWeaponTab === 'Parts' ? 'off' : ''}</b></div>
            <div className="selection-box">
              {activeWeaponTab === 'Parts' ? (
                ['Slide', 'Frame', 'Grip', 'Barrel'].map(part => (
                  <button key={part} className={selectedPart === part ? 'selected' : ''} onClick={() => setSelectedPart(part)}>{part}</button>
                ))
              ) : activeWeaponTab === 'Objects' ? (
                weaponObjects.map(object => (
                  <button key={object} className={selectedObject === object ? 'selected' : ''} onClick={() => setSelectedObject(object)}>{object}</button>
                ))
              ) : activeWeaponTab === 'Decals' ? (
                decalNames.map(decal => (
                  <button key={decal} className={selectedDecal === decal ? 'selected' : ''} onClick={() => setSelectedDecal(decal)}>{decal}</button>
                ))
              ) : activeWeaponTab === 'UV + AI' ? (
                aiOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => {
                      const match = skins.find(skin => skin.name.includes(option)) || skins[0]
                      setActiveSkin(match)
                      setActiveEditorTab('Weapon skins')
                    }}
                  >{option}</button>
                ))
              ) : (
                <span>Configure {activeWeaponTab.toLowerCase()} settings</span>
              )}
            </div>
          </>
        ) : (
          <div className="asset-empty">
            <Box size={30} />
            <b>{activeNav}</b>
            <span>{importedFile || 'Select or generate a 3D asset'}</span>
            <label className="import-model">
              <Upload size={14} /> Import model
              <input
                type="file"
                accept=".ydr,.yft,.ydd,.obj,.gltf,.glb"
                onChange={event => setImportedFile(event.target.files?.[0]?.name || '')}
              />
            </label>
          </div>
        )}
      </aside>

      <section className="center-workspace">
        <header className="topbar">
          <div className="editor-title"><strong>WEAPON</strong> <button>Editor</button></div>
          <div className="mode-actions">
            <button className="uv">UV guide: on</button>
            <button className={night ? 'day-mode active' : 'day-mode'} onClick={() => setNight(false)}><Sun size={14} /><span>Place</span></button>
            <button className={!night ? 'night-mode active' : 'night-mode'} onClick={() => setNight(true)}><Moon size={14} /><span>Night</span></button>
            <select aria-label="Preview mode" defaultValue="Studio"><option>Studio</option><option>Game</option></select>
            <button className="game-btn">Game</button>
            <button className="reset-btn" onClick={() => { setActiveSkin(skins[0]); setSelectedPart(''); setSelectedObject(''); setSelectedDecal(''); setWeaponName('w_pi_pistolmk2_dark_opium'); setTrailColor(trailColors[0]); setUseTrail(true); setTrailType('Smooth trail') }}><RotateCcw size={14} /> Reset</button>
          </div>
        </header>
        <div className="workspace-grid">
          <TexturePanel skin={activeSkin} />
          <WeaponModel trailColor={trailColor} useTrail={useTrail} skin={activeSkin} />
        </div>
      </section>

      <aside className="settings-panel">
        {activeNav === 'Weapons' && (
          <div className="effect-tabs">
            {editorTabs.map(tab => <button key={tab} className={activeEditorTab === tab ? 'active' : ''} onClick={() => setActiveEditorTab(tab)}>{tab}</button>)}
          </div>
        )}
        {activeEditorTab === 'Weapon skins' ? (
          <div className="skin-settings">
            <h3>Weapon skins</h3>
            <p>Choose a preset and preview it instantly.</p>
            <div className="skin-grid">
              {skins.map(skin => (
                <button
                  key={skin.id}
                  className={activeSkin.id === skin.id ? 'selected' : ''}
                  onClick={() => setActiveSkin(skin)}
                >
                  <span style={{ background: `linear-gradient(135deg,${skin.dark},${skin.light} 55%,${skin.edge})` }} />
                  <b>{skin.name}</b>
                </button>
              ))}
            </div>
            <button className="export-button" onClick={exportPreset}><Download size={14} /> Export preset</button>
          </div>
        ) : activeEditorTab === 'Trails' ? (
          <div className="trail-settings">
            <label className="check-row">
              <input type="checkbox" checked={useTrail} onChange={e => setUseTrail(e.target.checked)} />
              <span><WandSparkles size={16} /> Use a trail</span>
            </label>
            <div className="trail-selects">
              <label>Trail<select value={trailType} onChange={e => setTrailType(e.target.value)}><option>Smooth trail</option><option>Spark trail</option><option>Fire trail</option></select></label>
              <label>Part<select value={trailPart} onChange={e => setTrailPart(e.target.value)}><option value="fire">Smooth trail + fire</option><option value="muzzle">Muzzle flash</option><option value="tip">Weapon tip</option></select></label>
            </div>
            <div className="trail-preview"><Crosshair size={26} /></div>
            <div className="trail-colors">
              <h3>Trail colour</h3>
              <div className="color-grid">
                {trailColors.map(color => (
                  <button key={color} style={{ background: color }} className={trailColor === color ? 'selected' : ''} onClick={() => setTrailColor(color)} aria-label={`Set trail colour ${color}`} />
                ))}
              </div>
            </div>
          </div>
        ) : activeEditorTab === 'Weapon effects' ? (
          <div className="effect-content">
            <h3>Weapon effects</h3>
            <p>Adjust the selected effect strength.</p>
            <label className="range-control">Strength: {effectStrength}%<input type="range" min="0" max="100" value={effectStrength} onChange={e => setEffectStrength(Number(e.target.value))} /></label>
            <button onClick={() => setEffectStrength(100)}><Sparkles size={14} /> Max effect</button>
            <button onClick={exportPreset}><Download size={14} /> Export preset</button>
          </div>
        ) : activeEditorTab === 'Weapon names' ? (
          <div className="effect-content">
            <h3>Weapon name</h3>
            <p>Set the asset name used in previews.</p>
            <input className="text-control" value={weaponName} onChange={e => setWeaponName(e.target.value)} />
            <button onClick={exportPreset}><Download size={14} /> Export preset</button>
          </div>
        ) : activeEditorTab === 'Custom YPT' ? (
          <div className="effect-content">
            <h3>Custom YPT</h3>
            <p>Enter or replace the YPT preset name.</p>
            <input className="text-control" value={customYpt} onChange={e => setCustomYpt(e.target.value)} />
            <button onClick={exportPreset}><Download size={14} /> Export preset</button>
          </div>
        ) : activeEditorTab === 'Weapon features' ? (
          <div className="effect-content">
            <h3>Weapon features</h3>
            {['Flashlight', 'Laser', 'Scope', 'Silencer'].map(feature => (
              <label className="feature-row" key={feature}>
                <input type="checkbox" checked={selectedFeatures.includes(feature)} onChange={e => setSelectedFeatures(items => e.target.checked ? [...items, feature] : items.filter(item => item !== feature))} />
                {feature}
              </label>
            ))}
            <button onClick={exportPreset}><Download size={14} /> Export preset</button>
          </div>
        ) : activeEditorTab === 'Tracer' ? (
          <div className="effect-content">
            <h3>Tracer</h3>
            <p>Adjust tracer width.</p>
            <label className="range-control">Width: {tracerWidth}px<input type="range" min="1" max="12" value={tracerWidth} onChange={e => setTracerWidth(Number(e.target.value))} /></label>
            <button onClick={exportPreset}><Download size={14} /> Export preset</button>
          </div>
        ) : activeEditorTab === 'Muzzle effect' ? (
          <div className="effect-content">
            <h3>Muzzle effect</h3>
            <select className="text-control" value={muzzleEffect} onChange={e => setMuzzleEffect(e.target.value)}>
              <option>Fire burst</option><option>Blue spark</option><option>Smoke</option><option>None</option>
            </select>
            <button onClick={exportPreset}><Download size={14} /> Export preset</button>
          </div>
        ) : (
          <div className="effect-content">
            <h3>{activeEditorTab}</h3>
            <p>Configure the selected weapon effect.</p>
            <button onClick={() => setActiveSkin(skins[(skins.findIndex(skin => skin.id === activeSkin.id) + 1) % skins.length])}><WandSparkles size={14} /> Generate with AI</button>
            <button onClick={exportPreset}><Download size={14} /> Export preset</button>
          </div>
        )}
      </aside>
    </main>
  )
}

export default App
