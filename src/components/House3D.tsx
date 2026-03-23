import React, { useState } from 'react';
import { HOUSE_COMPONENTS } from '../types';

export const House3D = ({ 
  builtComponents, 
  color, 
  isInteriorView,
  positions = {},
  onMove,
  setIsDragging
}: { 
  builtComponents: string[], 
  color: string, 
  isInteriorView: boolean,
  positions?: Record<string, { x: number, z: number }>,
  onMove?: (id: string, x: number, z: number) => void,
  setIsDragging: (dragging: boolean) => void
}) => {
  const has = (id: string) => builtComponents.includes(id);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const WallMaterial = ({ color, opacity = 1 }: { color: string, opacity?: number }) => (
    <meshStandardMaterial 
      color={color} 
      transparent={opacity < 1} 
      opacity={opacity} 
      side={2} // DoubleSide
    />
  );

  const wallOpacity = isInteriorView ? 0.2 : 1;

  return (
    <group>
      {/* Base / Floor for dragging */}
      <mesh 
        position={[0, -0.05, 0]} 
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerMove={(e) => {
          if (draggingId && onMove) {
            e.stopPropagation();
            // Clamp position within house walls (-1.8 to 1.8)
            const x = Math.max(-1.8, Math.min(1.8, e.point.x));
            const z = Math.max(-1.8, Math.min(1.8, e.point.z));
            onMove(draggingId, x, z);
          }
        }}
        onPointerUp={() => {
          setDraggingId(null);
          setIsDragging(false);
        }}
        visible={false} // Invisible but raycastable
      >
        <planeGeometry args={[10, 10]} />
      </mesh>

      {has('base') && (
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[4.2, 0.2, 4.2]} />
          <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'base')?.color || "#8D6E63"} />
        </mesh>
      )}

      {/* Main Structure */}
      <group position={[0, 1, 0]}>
        {/* Walls */}
        {has('wall') && (
          <group>
            {/* Left Wall */}
            <mesh position={[-2, 0, 0]}>
              <boxGeometry args={[0.2, 2, 4]} />
              <WallMaterial color={color} opacity={wallOpacity} />
            </mesh>
            {/* Right Wall */}
            <mesh position={[2, 0, 0]}>
              <boxGeometry args={[0.2, 2, 4]} />
              <WallMaterial color={color} opacity={wallOpacity} />
            </mesh>
            {/* Back Wall */}
            <mesh position={[0, 0, -2]}>
              <boxGeometry args={[4.2, 2, 0.2]} />
              <WallMaterial color={color} opacity={wallOpacity} />
            </mesh>
            {/* Front Wall */}
            {(!isInteriorView || has('door')) && (
              <mesh position={[0, 0, 2]}>
                <boxGeometry args={[4.2, 2, 0.2]} />
                <WallMaterial color={color} opacity={isInteriorView ? 0.1 : 1} />
              </mesh>
            )}
          </group>
        )}

        {/* Door */}
        {has('door') && (
          <mesh position={[0, -0.4, 2.11]}>
            <boxGeometry args={[1, 1.2, 0.1]} />
            <meshStandardMaterial 
              color={HOUSE_COMPONENTS.find(c => c.id === 'door')?.color || "#5D4037"} 
              transparent={isInteriorView} 
              opacity={isInteriorView ? 0.3 : 1} 
            />
            {/* Door handle */}
            <mesh position={[0.35, 0, 0.06]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial color="#FFD600" transparent={isInteriorView} opacity={isInteriorView ? 0.3 : 1} />
            </mesh>
          </mesh>
        )}

        {/* Window */}
        {has('window') && (
          <group>
            <mesh position={[-1.2, 0.2, 2.11]}>
              <boxGeometry args={[0.8, 0.8, 0.1]} />
              <meshStandardMaterial 
                color={HOUSE_COMPONENTS.find(c => c.id === 'window')?.color || "#E1F5FE"} 
                transparent 
                opacity={isInteriorView ? 0.1 : 0.6} 
              />
            </mesh>
            <mesh position={[1.2, 0.2, 2.11]}>
              <boxGeometry args={[0.8, 0.8, 0.1]} />
              <meshStandardMaterial 
                color={HOUSE_COMPONENTS.find(c => c.id === 'window')?.color || "#E1F5FE"} 
                transparent 
                opacity={isInteriorView ? 0.1 : 0.6} 
              />
            </mesh>
          </group>
        )}
      </group>

      {/* Roof */}
      {has('roof') && !isInteriorView && (
        <group position={[0, 2, 0]}>
          <mesh rotation={[0, 0, 0]} position={[0, 0.5, 0]}>
            <coneGeometry args={[3.2, 1.5, 4]} />
            <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'roof')?.color || "#E64A19"} />
          </mesh>
          {/* Chimney */}
          {has('chimney') && (
            <mesh position={[1, 0.8, 0.5]}>
              <boxGeometry args={[0.4, 1, 0.4]} />
              <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'chimney')?.color || "#424242"} />
            </mesh>
          )}
        </group>
      )}

      {/* Garden */}
      {has('fence') && (
        <group>
          {[-2.5, 2.5].map(x => (
            <mesh key={x} position={[x, 0.3, 0]}>
              <boxGeometry args={[0.1, 0.6, 5]} />
              <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'fence')?.color || "#212121"} />
            </mesh>
          ))}
          {[-2.5, 2.5].map(z => (
            <mesh key={z} position={[0, 0.3, z]}>
              <boxGeometry args={[5, 0.6, 0.1]} />
              <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'fence')?.color || "#212121"} />
            </mesh>
          ))}
        </group>
      )}

      {has('pool') && (
        <mesh position={[0, -0.05, -4]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4, 3]} />
          <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'pool')?.color || "#00B0FF"} transparent opacity={0.8} />
        </mesh>
      )}

      {has('fountain') && (
        <group position={[-3, 0, 3]}>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.8, 0.8, 0.2, 32]} />
            <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'fountain')?.color || "#9E9E9E"} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.8, 16]} />
            <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'fountain')?.color || "#9E9E9E"} />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial color="#81D4FA" />
          </mesh>
        </group>
      )}

      {has('tree') && (
        <group position={[3, 0, 3]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.1, 0.15, 1, 8]} />
            <meshStandardMaterial color="#5D4037" />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <sphereGeometry args={[0.6, 16, 16]} />
            <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'tree')?.color || "#4CAF50"} />
          </mesh>
        </group>
      )}

      {has('mailbox') && (
        <group position={[1.5, 0, 2.8]}>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.1, 0.8, 0.1]} />
            <meshStandardMaterial color="#424242" />
          </mesh>
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[0.3, 0.3, 0.5]} />
            <meshStandardMaterial color={HOUSE_COMPONENTS.find(c => c.id === 'mailbox')?.color || "#F44336"} />
          </mesh>
        </group>
      )}

      {/* Interior / Furniture */}
      <group position={[0, 0, 0]}>
        {builtComponents.filter(id => {
          const comp = HOUSE_COMPONENTS.find(c => c.id === id);
          return comp && (comp.type === 'furniture' || comp.type === 'appliance' || comp.type === 'interior');
        }).map((id, idx) => {
          const comp = HOUSE_COMPONENTS.find(c => c.id === id);
          if (!comp) return null;

          // Use saved position or default grid position
          const pos = positions[id] || {
            x: (idx % 4) * 0.9 - 1.35,
            z: Math.floor(idx / 4) * 0.9 - 1.35
          };
          
          const color = comp.color || (comp.type === 'appliance' ? '#B0BEC5' : 
                        comp.type === 'furniture' ? '#A1887F' : 
                        comp.type === 'interior' ? '#FFAB91' : '#FF8C42');

          const isDragging = draggingId === id;

          return (
            <group 
              key={id} 
              position={[pos.x, isDragging ? 0.2 : 0, pos.z]}
              onPointerDown={(e) => {
                if (isInteriorView) {
                  e.stopPropagation();
                  setDraggingId(id);
                  setIsDragging(true);
                }
              }}
            >
              {/* Item Base/Legs */}
              <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[0.6, 0.2, 0.6]} />
                <meshStandardMaterial color={color} emissive={isDragging ? "#fff" : "#000"} emissiveIntensity={isDragging ? 0.2 : 0} />
              </mesh>
              {/* Main Body */}
              <mesh position={[0, 0.4, 0]}>
                <boxGeometry args={[0.5, 0.4, 0.5]} />
                <meshStandardMaterial color={color} emissive={isDragging ? "#fff" : "#000"} emissiveIntensity={isDragging ? 0.2 : 0} />
              </mesh>
              {/* Top Detail */}
              <mesh position={[0, 0.65, 0]}>
                <boxGeometry args={[0.3, 0.1, 0.3]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
              {/* Label/Icon placeholder */}
              <mesh position={[0, 0.4, 0.26]}>
                <boxGeometry args={[0.2, 0.2, 0.01]} />
                <meshStandardMaterial color="#333" />
              </mesh>
              
              {/* Drag Indicator */}
              {isDragging && (
                <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.4, 0.5, 32]} />
                  <meshStandardMaterial color="#FF8C42" transparent opacity={0.5} />
                </mesh>
              )}
            </group>
          );
        })}
      </group>

    </group>
  );
};
