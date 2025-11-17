import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, SpotLight, Stars } from '@react-three/drei'
import { useMemo, useState } from 'react'
import { ThreeDie } from './components/ThreeDie'
import { FlatDie } from './components/FlatDie'

type Mode = '3d' | '2d'

type ThreeDieSpec = {
  id: string
  label: string
  sides: number
  color: string
  accent: string
  size: number
  shape: 'box' | 'tetrahedron' | 'octahedron' | 'dodecahedron' | 'icosahedron'
  note: string
}

type FlatDieSpec = {
  id: string
  label: string
  sides: number
  color: string
  accent: string
  size: 'sm' | 'md' | 'lg'
  note: string
}

const threeDice: ThreeDieSpec[] = [
  {
    id: 'amber-d6',
    label: 'Янтарный кубик',
    sides: 6,
    color: '#c48c3a',
    accent: '#4d2e0f',
    size: 1,
    shape: 'box',
    note: 'Теплый янтарь с мягким сиянием для классических бросков.',
  },
  {
    id: 'jade-d8',
    label: 'Нефритовый октаэдр',
    sides: 8,
    color: '#0f5c44',
    accent: '#8ed0a1',
    size: 1.05,
    shape: 'octahedron',
    note: 'Изумрудное стекло, острые грани и уверенное звучание.',
  },
  {
    id: 'obsidian-d20',
    label: 'Обсидиановый икосаэдр',
    sides: 20,
    color: '#16171a',
    accent: '#d9caa6',
    size: 1.18,
    shape: 'icosahedron',
    note: 'Матовая ночь с тонкой позолотой для решающих проверок.',
  },
]

const flatDice: FlatDieSpec[] = [
  {
    id: 'ivory-d6',
    label: 'Кость из слоновой кости',
    sides: 6,
    color: 'linear-gradient(145deg, #f8e8cc 0%, #e5d4b1 100%)',
    accent: '#7d6030',
    size: 'md',
    note: 'Классическая шестигранная кость с латунной окантовкой.',
  },
  {
    id: 'garnet-d10',
    label: 'Гранатовый кристалл',
    sides: 10,
    color: 'linear-gradient(145deg, #6f1021 0%, #b3213e 100%)',
    accent: '#f6d9a3',
    size: 'lg',
    note: 'Кроваво-красный блеск для отчаянных рыцарских ставок.',
  },
  {
    id: 'lapis-d12',
    label: 'Лазуритовый додекаэдр',
    sides: 12,
    color: 'linear-gradient(145deg, #1f3b79 0%, #355fa8 100%)',
    accent: '#cbd9ff',
    size: 'lg',
    note: 'Насыщенное небо и серебряные прожилки для магических бросков.',
  },
]

const roll = (sides: number) => Math.floor(Math.random() * sides) + 1

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  )
}

export default function App() {
  const [mode, setMode] = useState<Mode>('3d')
  const [rollSeed3d, setRollSeed3d] = useState(1)
  const [rollSeed2d, setRollSeed2d] = useState(1)

  const [threeResults, setThreeResults] = useState<Record<string, number>>(() =>
    Object.fromEntries(threeDice.map((die) => [die.id, roll(die.sides)])),
  )
  const [flatResults, setFlatResults] = useState<Record<string, number>>(() =>
    Object.fromEntries(flatDice.map((die) => [die.id, roll(die.sides)])),
  )

  const total3d = useMemo(
    () => threeDice.reduce((sum, die) => sum + (threeResults[die.id] ?? 0), 0),
    [threeResults],
  )

  const total2d = useMemo(
    () => flatDice.reduce((sum, die) => sum + (flatResults[die.id] ?? 0), 0),
    [flatResults],
  )

  const handleRoll3d = () => {
    setThreeResults(Object.fromEntries(threeDice.map((die) => [die.id, roll(die.sides)])))
    setRollSeed3d((s) => s + 1)
  }

  const handleRoll2d = () => {
    setFlatResults(Object.fromEntries(flatDice.map((die) => [die.id, roll(die.sides)])))
    setRollSeed2d((s) => s + 1)
  }

  return (
    <div className="page">
      <div className="hero">
        <div className="hero__glass" />
        <div className="hero__content">
          <p className="hero__eyebrow">Лавка мастера костей</p>
          <h1>Два режима. Одна легенда.</h1>
          <p className="hero__lede">
            Переключайтесь между объёмным броском 3D костей и бархатным вращением 2D плиток.
            Каждая кость уникальна по форме, оттенку и весу.
          </p>
          <div className="hero__actions">
            <button
              className={mode === '3d' ? 'btn btn--primary' : 'btn'}
              onClick={() => setMode('3d')}
            >
              3D бросок
            </button>
            <button
              className={mode === '2d' ? 'btn btn--primary' : 'btn'}
              onClick={() => setMode('2d')}
            >
              2D бросок
            </button>
          </div>
        </div>
      </div>

      {mode === '3d' && (
        <section className="panel">
          <SectionHeader
            title="Бросок 3D костей"
            subtitle="Тяжёлые объёмные грани, мягкий свет свечей и шелест ковров из восточных трактиров."
          />
          <div className="three-area">
            <div className="three-area__canvas">
              <Canvas shadows camera={{ position: [6, 5, 8], fov: 42 }}>
                <color attach="background" args={[0.07, 0.05, 0.03]} />
                <ambientLight intensity={0.3} />
                <spotLight
                  position={[5, 10, 7]}
                  angle={0.6}
                  penumbra={0.4}
                  intensity={2}
                  castShadow
                  color="#ffdca8"
                />
                <SpotLight
                  position={[-9, 7, 4]}
                  penumbra={0.3}
                  distance={18}
                  angle={0.5}
                  attenuation={5}
                  intensity={1.4}
                  color="#c0e4ff"
                />
                <group position={[0, 0.6, 0]}>
                  {threeDice.map((die, index) => (
                    <group key={die.id} position={[index * 2.2 - 2.2, 0, 0]}>
                      <ThreeDie
                        rollSeed={rollSeed3d}
                        {...die}
                        emissive={die.accent}
                        metalness={0.45}
                      />
                    </group>
                  ))}
                </group>
                <Stars depth={40} radius={40} fade speed={0.6} count={1200} />
                <Environment preset="warehouse" />
                <ContactShadows position={[0, -0.1, 0]} opacity={0.4} scale={10} blur={2.8} />
                <OrbitControls enableDamping maxDistance={16} minDistance={6} />
              </Canvas>
            </div>
            <div className="three-area__panel">
              <div className="panel__body">
                <h3>Результаты</h3>
                <ul className="results">
                  {threeDice.map((die) => (
                    <li key={die.id}>
                      <div>
                        <strong>{die.label}</strong>
                        <p className="muted">{die.note}</p>
                      </div>
                      <span className="badge">{threeResults[die.id]}</span>
                    </li>
                  ))}
                </ul>
                <div className="totals">
                  <span>Сумма броска</span>
                  <div className="total-value">{total3d}</div>
                </div>
                <button className="btn btn--primary btn--full" onClick={handleRoll3d}>
                  Бросить объёмные кости
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {mode === '2d' && (
        <section className="panel">
          <SectionHeader
            title="Плоские 2D кости"
            subtitle="Тиснёные пластины, резные рунические цифры и покрытие из воска."
          />
          <div className="flat-grid">
            {flatDice.map((die) => (
              <div key={die.id} className="flat-grid__item">
                <FlatDie
                  label={die.label}
                  value={flatResults[die.id]}
                  sides={die.sides}
                  color={die.color}
                  accent={die.accent}
                  size={die.size}
                />
                <p className="muted">{die.note}</p>
              </div>
            ))}
          </div>
          <div className="flat-actions">
            <div className="totals">
              <span>Сумма броска</span>
              <div className="total-value">{total2d}</div>
            </div>
            <button className="btn btn--primary" onClick={handleRoll2d}>
              Перебросить 2D пластины
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
