import React, { useState, useEffect, useRef } from "react";
import { RotateCw, Move, HelpCircle, LayoutGrid, Hammer, Minimize2 } from "lucide-react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
  color: string;
  width: number;
  dash?: string;
  label?: string;
}

export default function Architectural3DViewer() {
  // Model state
  const [modelType, setModelType] = useState<"bungalow" | "compact" | "storey">("bungalow");
  
  // Custom rotation parameters, initialized to an isometric view
  const [yaw, setYaw] = useState<number>(0.6); // Angle in radians
  const [pitch, setPitch] = useState<number>(0.35); // Angle in radians
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const rotationStartRef = useRef<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-rotate effect when not dragging/paused
  useEffect(() => {
    if (!isRotating || isDragging) return;
    const interval = setInterval(() => {
      setYaw((y) => (y + 0.006) % (Math.PI * 2));
    }, 16);
    return () => clearInterval(interval);
  }, [isRotating, isDragging]);

  // Define 3D vertices based on the chosen model type
  const getVertices = (): Point3D[] => {
    if (modelType === "storey") {
      // Two-Storey structure with realistic balconies, stairs, and columns
      return [
        // Ground Slab Outer corners (0 - 3)
        { x: -1.7, y: -1.2, z: -1.0 },
        { x: 1.7, y: -1.2, z: -1.0 },
        { x: 1.7, y: -1.2, z: 1.0 },
        { x: -1.7, y: -1.2, z: 1.0 },

        // Mid Slab Floor (First Floor Slab) (4 - 7)
        { x: -1.7, y: -0.1, z: -1.0 },
        { x: 1.7, y: -0.1, z: -1.0 },
        { x: 1.7, y: -0.1, z: 1.0 },
        { x: -1.7, y: -0.1, z: 1.0 },

        // Top Wall Ceiling Level / Wall Plate (8 - 11)
        { x: -1.7, y: 0.9, z: -1.0 },
        { x: 1.7, y: 0.9, z: -1.0 },
        { x: 1.7, y: 0.9, z: 1.0 },
        { x: -1.7, y: 0.9, z: 1.0 },

        // Roof Crest / Ridge Peak (12 - 13)
        { x: 0, y: 1.5, z: -1.0 },
        { x: 0, y: 1.5, z: 1.0 },

        // Ground Floor Entry door frame (14 - 17)
        { x: -0.25, y: -1.2, z: 1.0 },
        { x: 0.25, y: -1.2, z: 1.0 },
        { x: 0.25, y: -0.5, z: 1.0 },
        { x: -0.25, y: -0.5, z: 1.0 },

        // Balcony projection structure (18 - 21)
        { x: -0.9, y: -0.1, z: 1.5 },
        { x: 0.9, y: -0.1, z: 1.5 },
        { x: -0.9, y: 0.3, z: 1.5 },
        { x: 0.9, y: 0.3, z: 1.5 },
        
        // Foundation pad support columns (underground spec) (22 - 25)
        { x: -1.7, y: -1.7, z: -1.0 },
        { x: 1.7, y: -1.7, z: -1.0 },
        { x: 1.7, y: -1.7, z: 1.0 },
        { x: -1.7, y: -1.7, z: 1.0 },

        // Staircase coordinates (diagonal treads visualization) (26 - 29)
        { x: -1.1, y: -1.2, z: -0.2 },
        { x: -1.1, y: -0.9, z: 0.1 },
        { x: -1.1, y: -0.6, z: 0.4 },
        { x: -1.1, y: -0.3, z: 0.7 },

        // 1st Floor Balcony Access glass sliding doors (30 - 33)
        { x: -0.3, y: -0.1, z: 1.0 },
        { x: 0.3, y: -0.1, z: 1.0 },
        { x: 0.3, y: 0.6, z: 1.0 },
        { x: -0.3, y: 0.6, z: 1.0 },

        // Ground Floor side windows (Left side) (34 - 37)
        { x: -1.7, y: -0.8, z: -0.4 },
        { x: -1.7, y: -0.8, z: 0.4 },
        { x: -1.7, y: -0.3, z: 0.4 },
        { x: -1.7, y: -0.3, z: -0.4 }
      ];
    } else if (modelType === "compact") {
      // 2-Bedroom compact cottage layout
      return [
        // Slab Outer bounds (0 - 3)
        { x: -1.4, y: -0.9, z: -0.9 },
        { x: 1.4, y: -0.9, z: -0.9 },
        { x: 1.4, y: -0.9, z: 0.9 },
        { x: -1.4, y: -0.9, z: 0.9 },

        // Slab Inner parallel offsets (double wall visualizer) (4 - 7)
        { x: -1.3, y: -0.9, z: -0.8 },
        { x: 1.3, y: -0.9, z: -0.8 },
        { x: 1.3, y: -0.9, z: 0.8 },
        { x: -1.3, y: -0.9, z: 0.8 },

        // Wall plate top (roof truss connection height) (8 - 11)
        { x: -1.4, y: 0.2, z: -0.9 },
        { x: 1.4, y: 0.2, z: -0.9 },
        { x: 1.4, y: 0.2, z: 0.9 },
        { x: -1.4, y: 0.2, z: 0.9 },

        // Roof Ridge (12 - 13)
        { x: 0, y: 0.85, z: -0.9 },
        { x: 0, y: 0.85, z: 0.9 },

        // Cottage Front door frame (14 - 17)
        { x: -0.7, y: -0.9, z: 0.9 },
        { x: -0.2, y: -0.9, z: 0.9 },
        { x: -0.2, y: -0.2, z: 0.9 },
        { x: -0.7, y: -0.2, z: 0.9 },

        // Front window panel (Master bed front) (18 - 21)
        { x: 0.3, y: -0.5, z: 0.9 },
        { x: 0.9, y: -0.5, z: 0.9 },
        { x: 0.3, y: 0.0, z: 0.9 },
        { x: 0.9, y: 0.0, z: 0.9 },

        // Internal partitions (double-wall bedroom division) (22 - 25)
        { x: 0.0, y: -0.9, z: -0.9 },
        { x: 0.0, y: -0.9, z: 0.9 },
        { x: 0.0, y: 0.2, z: -0.9 },
        { x: 0.0, y: 0.2, z: 0.9 }
      ];
    } else {
      // Default: Classic 3-Bedroom bungalow deluxe (fully scaled real house)
      return [
        // Foundation Outer Slab Ring (0 - 3)
        { x: -2.0, y: -1.1, z: -1.2 },
        { x: 2.0, y: -1.1, z: -1.2 },
        { x: 2.0, y: -1.1, z: 1.2 },
        { x: -2.0, y: -1.1, z: 1.2 },

        // Foundation Inner Offset for Masonry Thickness (4 - 7)
        { x: -1.9, y: -1.1, z: -1.1 },
        { x: 1.9, y: -1.1, z: -1.1 },
        { x: 1.9, y: -1.1, z: 1.1 },
        { x: -1.9, y: -1.1, z: 1.1 },

        // Ceiling beam / Wall head plate level (8 - 11)
        { x: -2.0, y: 0.3, z: -1.2 },
        { x: 2.0, y: 0.3, z: -1.2 },
        { x: 2.0, y: 0.3, z: 1.2 },
        { x: -2.0, y: 0.3, z: 1.2 },

        // Roof structural Apex Ridge Points (12 - 13)
        { x: 0, y: 1.15, z: -1.2 },
        { x: 0, y: 1.15, z: 1.2 },

        // Front Veranda recessed pillars base (14 - 15)
        { x: -0.8, y: -1.1, z: 1.6 },
        { x: 0.8, y: -1.1, z: 1.6 },

        // Front Veranda pillars top (16 - 17)
        { x: -0.8, y: 0.3, z: 1.6 },
        { x: 0.8, y: 0.3, z: 1.6 },

        // Main Living room door frame (18 - 21)
        { x: -1.4, y: -1.1, z: 1.2 },
        { x: -0.9, y: -1.1, z: 1.2 },
        { x: -0.9, y: -0.3, z: 1.2 },
        { x: -1.4, y: -0.3, z: 1.2 },

        // Bay window system (Master room front) (22 - 25)
        { x: 0.8, y: -0.6, z: 1.2 },
        { x: 1.5, y: -0.6, z: 1.2 },
        { x: 1.5, y: 0.0, z: 1.2 },
        { x: 0.8, y: 0.0, z: 1.2 },

        // Internal Corridor division frames (26 - 29)
        { x: -0.5, y: -1.1, z: -1.2 },
        { x: -0.5, y: -1.1, z: 1.2 },
        { x: -0.5, y: 0.3, z: -1.2 },
        { x: -0.5, y: 0.3, z: 1.2 }
      ];
    }
  };

  // Define edges connecting the vertices
  const getEdges = (): Edge[] => {
    const goldColor = "#C1440E"; // Custom terracotta orange clay accent
    const greenColor = "#1A4731"; // Corporate forest green
    const grayColor = "rgba(100, 116, 139, 0.4)"; // Faded structural support grid
    const dimColor = "rgba(193, 68, 14, 0.85)"; // Terracotta dimension markers

    if (modelType === "storey") {
      return [
        // Pad foundations (soil load points)
        { a: 22, b: 0, color: goldColor, width: 2, dash: "4 4" },
        { a: 23, b: 1, color: goldColor, width: 2, dash: "4 4" },
        { a: 24, b: 2, color: goldColor, width: 2, dash: "4 4" },
        { a: 25, b: 3, color: goldColor, width: 2, dash: "4 4" },

        // Ground slab ring
        { a: 0, b: 1, color: greenColor, width: 3, label: "9.5m Width" },
        { a: 1, b: 2, color: greenColor, width: 3 },
        { a: 2, b: 3, color: greenColor, width: 3, label: "6.0m Depth" },
        { a: 3, b: 0, color: greenColor, width: 3 },

        // Corner load pillars (Reinforced concrete)
        { a: 0, b: 4, color: greenColor, width: 2.5 },
        { a: 1, b: 5, color: greenColor, width: 2.5 },
        { a: 2, b: 6, color: greenColor, width: 2.5 },
        { a: 3, b: 7, color: greenColor, width: 2.5 },

        // First Floor concrete ring beam
        { a: 4, b: 5, color: greenColor, width: 3.5, label: "Concrete Plinth Beam" },
        { a: 5, b: 6, color: greenColor, width: 3.5 },
        { a: 6, b: 7, color: greenColor, width: 3.5 },
        { a: 7, b: 4, color: greenColor, width: 3.5 },

        // Upper floor structural pillars
        { a: 4, b: 8, color: greenColor, width: 2 },
        { a: 5, b: 9, color: greenColor, width: 2 },
        { a: 6, b: 10, color: greenColor, width: 2 },
        { a: 7, b: 11, color: greenColor, width: 2 },

        // Top Roof double wall plates
        { a: 8, b: 9, color: greenColor, width: 2 },
        { a: 9, b: 10, color: greenColor, width: 2 },
        { a: 10, b: 11, color: greenColor, width: 2 },
        { a: 11, b: 8, color: greenColor, width: 2 },

        // Roof Pitch Rafters and Gable Peaks (Double Gable Truss design)
        { a: 8, b: 12, color: goldColor, width: 2.5 },
        { a: 9, b: 12, color: goldColor, width: 2.5 },
        { a: 10, b: 13, color: goldColor, width: 2.5 },
        { a: 11, b: 13, color: goldColor, width: 2.5 },
        { a: 12, b: 13, color: goldColor, width: 3, label: "Super-duty King-posts" },

        // Ground Floor Entry door frame structure
        { a: 14, b: 17, color: dimColor, width: 2 },
        { a: 17, b: 16, color: dimColor, width: 2 },
        { a: 16, b: 15, color: dimColor, width: 2 },

        // First Floor Sliding Balcony doors outline
        { a: 30, b: 33, color: "rgba(56, 189, 248, 0.8)", width: 2 },
        { a: 33, b: 32, color: "rgba(56, 189, 248, 0.8)", width: 2 },
        { a: 32, b: 31, color: "rgba(56, 189, 248, 0.8)", width: 2 },

        // Balcony cantilever slab structure projection
        { a: 6, b: 19, color: grayColor, width: 2.5 },
        { a: 7, b: 18, color: grayColor, width: 2.5 },
        { a: 18, b: 19, color: grayColor, width: 3 },
        { a: 18, b: 20, color: goldColor, width: 2 },
        { a: 19, b: 21, color: goldColor, width: 2 },
        { a: 20, b: 21, color: goldColor, width: 2, label: "Steel Safety Railing" },

        // Internal structural staircase steps visualization
        { a: 26, b: 27, color: goldColor, width: 2, dash: "2 2" },
        { a: 27, b: 28, color: goldColor, width: 2, dash: "2 2" },
        { a: 28, b: 29, color: goldColor, width: 2, dash: "2 2" },

        // Left Side Windows
        { a: 34, b: 37, color: "rgba(56, 189, 248, 0.7)", width: 1.5 },
        { a: 37, b: 36, color: "rgba(56, 189, 248, 0.7)", width: 1.5 },
        { a: 36, b: 35, color: "rgba(56, 189, 248, 0.7)", width: 1.5 },
        { a: 35, b: 34, color: "rgba(56, 189, 248, 0.7)", width: 1.5 }
      ];
    } else if (modelType === "compact") {
      return [
        // Foundation exterior footprint
        { a: 0, b: 1, color: greenColor, width: 3, label: "7.8m Width" },
        { a: 1, b: 2, color: greenColor, width: 3 },
        { a: 2, b: 3, color: greenColor, width: 3, label: "5.5m Depth" },
        { a: 3, b: 0, color: greenColor, width: 3 },

        // Double Wall bricks offset inner plinth
        { a: 4, b: 5, color: "rgba(26, 71, 49, 0.35)", width: 1.5 },
        { a: 5, b: 6, color: "rgba(26, 71, 49, 0.35)", width: 1.5 },
        { a: 6, b: 7, color: "rgba(26, 71, 49, 0.35)", width: 1.5 },
        { a: 7, b: 4, color: "rgba(26, 71, 49, 0.35)", width: 1.5 },

        // Wall load stud pillars
        { a: 0, b: 8, color: greenColor, width: 2 },
        { a: 1, b: 9, color: greenColor, width: 2 },
        { a: 2, b: 10, color: greenColor, width: 2 },
        { a: 3, b: 11, color: greenColor, width: 2 },

        // Top horizontal beam level
        { a: 8, b: 9, color: greenColor, width: 2 },
        { a: 9, b: 10, color: greenColor, width: 2 },
        { a: 10, b: 11, color: greenColor, width: 2 },
        { a: 11, b: 8, color: greenColor, width: 2 },

        // Gable timber framing roof rafters
        { a: 8, b: 12, color: goldColor, width: 2.5 },
        { a: 9, b: 12, color: goldColor, width: 2.5 },
        { a: 10, b: 13, color: goldColor, width: 2.5 },
        { a: 11, b: 13, color: goldColor, width: 2.5 },
        { a: 12, b: 13, color: goldColor, width: 3.5, label: "Pre-painted G28 Ridge" },

        // Internal bedroom/living partition wall
        { a: 22, b: 23, color: "rgba(26, 71, 49, 0.5)", width: 2, dash: "5 5" },
        { a: 24, b: 25, color: "rgba(26, 71, 49, 0.5)", width: 2, dash: "5 5" },

        // Master Front door panel outline
        { a: 14, b: 17, color: dimColor, width: 2 },
        { a: 17, b: 16, color: dimColor, width: 2 },
        { a: 16, b: 15, color: dimColor, width: 2 },

        // Front master bedroom window
        { a: 18, b: 19, color: "rgba(56, 189, 248, 0.8)", width: 1.5 },
        { a: 19, b: 21, color: "rgba(56, 189, 248, 0.8)", width: 1.5 },
        { a: 21, b: 20, color: "rgba(56, 189, 248, 0.8)", width: 1.5 },
        { a: 20, b: 18, color: "rgba(56, 189, 248, 0.8)", width: 1.5 }
      ];
    } else {
      // Bungalow (Fully articulated 3-Bedroom)
      return [
        // Exterior Foundation ring beam
        { a: 0, b: 1, color: greenColor, width: 3.5, label: "12.5m Width" },
        { a: 1, b: 2, color: greenColor, width: 3.5 },
        { a: 2, b: 3, color: greenColor, width: 3.5, label: "8.0m Depth" },
        { a: 3, b: 0, color: greenColor, width: 3.5 },

        // Inner double-wall plinth offsets (Masonry rendering)
        { a: 4, b: 5, color: "rgba(26, 71, 49, 0.4)", width: 1.5 },
        { a: 5, b: 6, color: "rgba(26, 71, 49, 0.4)", width: 1.5 },
        { a: 6, b: 7, color: "rgba(26, 71, 49, 0.4)", width: 1.5 },
        { a: 7, b: 4, color: "rgba(26, 71, 49, 0.4)", width: 1.5 },

        // Solid brick structural pillars at corners
        { a: 0, b: 8, color: greenColor, width: 2.5 },
        { a: 1, b: 9, color: greenColor, width: 2.5 },
        { a: 2, b: 10, color: greenColor, width: 2.5 },
        { a: 3, b: 11, color: greenColor, width: 2.5 },

        // Internal corridor partitions
        { a: 26, b: 27, color: "rgba(26, 71, 49, 0.45)", width: 1.5, dash: "5 5" },
        { a: 28, b: 29, color: "rgba(26, 71, 49, 0.45)", width: 1.5, dash: "5 5" },

        // Top horizontal lintel wall head plate
        { a: 8, b: 9, color: greenColor, width: 2 },
        { a: 9, b: 10, color: greenColor, width: 2 },
        { a: 10, b: 11, color: greenColor, width: 2 },
        { a: 11, b: 8, color: greenColor, width: 2 },

        // Front recessed Veranda posts
        { a: 14, b: 16, color: goldColor, width: 3 },
        { a: 15, b: 17, color: goldColor, width: 3 },
        { a: 16, b: 17, color: goldColor, width: 2, label: "Eucalyptus Porch Beam" },

        // Main Living room double door portal
        { a: 18, b: 21, color: dimColor, width: 2.5 },
        { a: 21, b: 20, color: dimColor, width: 2.5 },
        { a: 20, b: 19, color: dimColor, width: 2.5 },

        // Master Bed bay window frame panels (divided in 2 panes)
        { a: 22, b: 23, color: "rgba(56, 189, 248, 0.8)", width: 1.5 },
        { a: 23, b: 24, color: "rgba(56, 189, 248, 0.8)", width: 1.5 },
        { a: 24, b: 25, color: "rgba(56, 189, 248, 0.8)", width: 1.5 },
        { a: 25, b: 22, color: "rgba(56, 189, 248, 0.8)", width: 1.5 },

        // Heavy-truss timber roof system with ridge purlin
        { a: 8, b: 12, color: goldColor, width: 2.5 },
        { a: 9, b: 12, color: goldColor, width: 2.5 },
        { a: 10, b: 13, color: goldColor, width: 2.5 },
        { a: 11, b: 13, color: goldColor, width: 2.5 },
        { a: 12, b: 13, color: goldColor, width: 3.5, label: "Prepainted Clad G28" }
      ];
    }
  };

  // Drag interaction handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    rotationStartRef.current = { yaw, pitch };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    
    // Convert drag movement to angles
    setYaw(rotationStartRef.current.yaw - dx * 0.007);
    setPitch(Math.max(-Math.PI/3, Math.min(Math.PI/3, rotationStartRef.current.pitch + dy * 0.007)));
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile/tablet responsive orbit drag support
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    setIsDragging(true);
    dragStartRef.current = { x: touch.clientX, y: touch.clientY };
    rotationStartRef.current = { yaw, pitch };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const dx = touch.clientX - dragStartRef.current.x;
    const dy = touch.clientY - dragStartRef.current.y;

    setYaw(rotationStartRef.current.yaw - dx * 0.007);
    setPitch(Math.max(-Math.PI/3, Math.min(Math.PI/3, rotationStartRef.current.pitch + dy * 0.007)));
  };

  // Projection math
  const projectedVertices = getVertices().map((pt) => {
    // 1. Rotate around Y-axis (Yaw)
    const x1 = pt.x * Math.cos(yaw) - pt.z * Math.sin(yaw);
    const z1 = pt.x * Math.sin(yaw) + pt.z * Math.cos(yaw);

    // 2. Rotate around X-axis (Pitch)
    const y2 = pt.y * Math.cos(pitch) - z1 * Math.sin(pitch);
    const z2 = pt.y * Math.sin(pitch) + z1 * Math.cos(pitch);

    // Dynamic scale depending on view port container
    const scale = 110;
    const centerX = 260; // relative to inner coordinate space
    const centerY = 190;

    return {
      x: centerX + x1 * scale,
      y: centerY - y2 * scale, // Subtract because high Y values should render higher on screen
      depth: z2, // Keep depth for vertex ordering or layering
    };
  });

  return (
    <div className="bg-[#0D1814] text-white rounded-3xl p-6 border border-emerald-900/60 shadow-xl overflow-hidden relative" id="rotatable-3d-model-stage">
      <div className="absolute top-4 left-4 z-10 space-y-1">
        <span className="text-[10px] text-[#C1440E] font-bold uppercase tracking-[0.25em] font-mono block">Enjo Real-time CAD Simulation</span>
        <h4 className="text-lg font-extrabold text-white tracking-tight leading-none capitalize">
          Rotatable 3D {modelType === "storey" ? "Storey Villa" : modelType === "compact" ? "2BR Cottage" : "3BR Bungalow"} Layout
        </h4>
        <p className="text-[11px] text-zinc-400 font-light flex items-center gap-1">
          <Move className="w-3 h-3 text-[#C1440E]" /> Click and drag / slide to fully orbit and tilt the structure
        </p>
      </div>

      {/* Model toggle switcher */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap gap-2 justify-between items-center bg-[#070D0B]/80 backdrop-blur-md p-2.5 rounded-2xl border border-[#1A4731]/40">
        <div className="flex gap-1.5 font-sans">
          <button
            onClick={() => setModelType("bungalow")}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              modelType === "bungalow"
                ? "bg-[#C1440E] text-white"
                : "bg-white/5 hover:bg-white/10 text-zinc-300"
            }`}
          >
            3BR Bungalow
          </button>
          <button
            onClick={() => setModelType("compact")}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              modelType === "compact"
                ? "bg-[#C1440E] text-white"
                : "bg-white/5 hover:bg-white/10 text-zinc-300"
            }`}
          >
            2BR Cottage
          </button>
          <button
            onClick={() => setModelType("storey")}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              modelType === "storey"
                ? "bg-[#C1440E] text-white"
                : "bg-white/5 hover:bg-white/10 text-zinc-300"
            }`}
          >
            Two-Storey
          </button>
        </div>

        <button
          onClick={() => setIsRotating(!isRotating)}
          className={`p-1.5 rounded-lg text-xs font-bold font-mono transition-colors flex items-center gap-1.5 cursor-pointer ${
            isRotating ? "bg-emerald-900/40 text-[#C1440E]" : "bg-white/5 text-zinc-400"
          }`}
          title="Toggle Auto-Spinning"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isRotating ? "animate-spin" : ""}`} style={{ animationDuration: "14s" }} />
          <span>{isRotating ? "Auto Spin" : "Manual Orbit"}</span>
        </button>
      </div>

      {/* Interactive Drag Vector Area */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUpOrLeave}
        className="w-full h-[320px] sm:h-[380px] bg-gradient-to-b from-transparent to-[#070D0B]/40 flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
        id="vector-isometric-projection-canvas"
      >
        <svg
          viewBox="0 0 520 380"
          className="w-full h-full max-w-lg overflow-visible pointer-events-none"
        >
          {/* Subtle architectural foundation grid markings */}
          <g opacity="0.1">
            <line x1="60" y1="280" x2="460" y2="280" stroke="white" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="260" y1="40" x2="260" y2="340" stroke="white" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="260" cy="190" r="140" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 8" />
          </g>

          {/* Render 3D Edges */}
          {getEdges().map((edge, idx) => {
            const p1 = projectedVertices[edge.a];
            const p2 = projectedVertices[edge.b];
            
            if (!p1 || !p2) return null;

            return (
              <g key={idx}>
                {/* Thick glow beneath the structural path */}
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={edge.color}
                  strokeWidth={edge.width + 2}
                  opacity="0.1"
                  strokeLinecap="round"
                />
                
                {/* Core structural line */}
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={edge.color}
                  strokeWidth={edge.width}
                  strokeDasharray={edge.dash}
                  opacity="0.85"
                  strokeLinecap="round"
                />

                {/* If the edge contains an explicit text label (dimension indicator) */}
                {edge.label && (
                  <g transform={`translate(${(p1.x + p2.x)/2}, ${(p1.y + p2.y)/2})`}>
                    <rect
                      x="-55"
                      y="-12"
                      width="110"
                      height="18"
                      rx="6"
                      fill="#070D0B"
                      stroke="rgba(193,68,14,0.4)"
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#C1440E"
                      fontSize="9"
                      fontWeight="bold"
                      className="font-mono tracking-wide"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Render 3D joint nodes to represent architectural structural anchors */}
          {projectedVertices.map((pt, idx) => {
            // Filter down which nodes deserve rendering to avoid clutter
            const isStructuralPadNode = idx < 4 || (modelType === "storey" && idx >= 22 && idx <= 25);
            if (!isStructuralPadNode) return null;

            return (
              <g key={`node-${idx}`} transform={`translate(${pt.x}, ${pt.y})`}>
                {/* Foundation footing marker */}
                <circle cx="0" cy="0" r="6" fill="#070D0B" stroke="#C1440E" strokeWidth="2" />
                <circle cx="0" cy="0" r="1.5" fill="#C1440E" />
                {idx >= 22 && idx <= 25 && (
                  <text
                    x="10"
                    y="4"
                    fill="rgba(255,255,255,0.5)"
                    fontSize="7"
                    fontWeight="bold"
                  >
                    PAD
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Floating Specs Overview Side Panel */}
      <div className="absolute top-4 right-4 z-10 hidden md:block bg-[#070D0B]/85 border border-emerald-950 p-4 rounded-2xl max-w-[170px] text-zinc-300 space-y-2.5">
        <h5 className="text-[10px] uppercase font-bold text-[#C1440E] tracking-wider flex items-center gap-1 font-mono">
          <Hammer className="w-3 h-3 text-[#C1440E]" /> Core Parameters
        </h5>
        <div className="text-[9px] font-sans space-y-1.5 font-medium">
          <div className="flex justify-between border-b border-emerald-950 pb-1">
            <span>Slab Thickness:</span>
            <span className="text-white font-bold">150mm</span>
          </div>
          <div className="flex justify-between border-b border-emerald-950 pb-1">
            <span>Cement Grade:</span>
            <span className="text-white font-bold">32.5R/42.5R</span>
          </div>
          <div className="flex justify-between border-b border-emerald-950 pb-1">
            <span>Column Pitch:</span>
            <span className="text-white font-bold">Reinforced</span>
          </div>
          <div className="flex justify-between">
            <span>Timber Truss:</span>
            <span className="text-[#C1440E] font-bold">Eucalyptus</span>
          </div>
        </div>
      </div>
    </div>
  );
}
