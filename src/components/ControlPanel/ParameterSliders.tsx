import React from 'react';
import { useTableStore, TableParameters } from '../../store/useTableStore';
import { Slider } from '../ui/slider';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ScrollArea } from '../ui/scroll-area';
import { Card, CardContent } from '../ui/card';
import { Box, Layout, Palette, Database, Eye } from 'lucide-react';
import { hslToHex } from '../ThreeViewer/TableModel';

interface ParameterConfig {
  key: keyof TableParameters;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  unit: string;
}

const sections = [
  {
    title: '桌面尺寸',
    icon: <Box size={16} className="text-indigo-400" />,
    params: [
      { key: 'tableLength', label: '桌面长度', description: '控制桌面的纵向长度', min: 1200, max: 2400, step: 10, unit: 'mm' },
      { key: 'tableWidth', label: '桌面宽度', description: '控制桌面的横向宽度', min: 600, max: 1200, step: 10, unit: 'mm' },
      { key: 'cornerRadius', label: '桌角圆弧', description: '桌面四角的平滑半径', min: 0, max: 150, step: 1, unit: 'mm' },
    ] as ParameterConfig[]
  },
  {
    title: '腿部结构',
    icon: <Layout size={16} className="text-indigo-400" />,
    params: [
      { key: 'legHeight', label: '腿部高度', description: '桌腿离地高度，决定桌子高矮', min: 700, max: 1050, step: 5, unit: 'mm' },
      { key: 'legWidth', label: '腿截面宽', description: '桌腿截面的厚度与视觉重感', min: 40, max: 120, step: 2, unit: 'mm' },
      { key: 'legFlare', label: '腿张开度', description: '桌腿向外倾斜的舒展角度', min: 0, max: 15, step: 0.5, unit: '°' },
      { key: 'legInset', label: '向内偏移', description: '桌腿相对于桌角内缩的间距', min: 0, max: 200, step: 5, unit: 'mm' },
    ] as ParameterConfig[]
  },
  {
    title: '桌架 & 材质',
    icon: <Palette size={16} className="text-indigo-400" />,
    params: [
      { key: 'apronHeight', label: '支撑梁高', description: '桌面下支撑框架的侧边高度', min: 40, max: 120, step: 5, unit: 'mm' },
      { key: 'colorHue', label: '表面色相', description: '材质颜色的基础色相值', min: 0, max: 360, step: 1, unit: '°' },
      { key: 'metalness', label: '金属光泽', description: '表面反光呈现的金属质感强弱', min: 0, max: 1, step: 0.01, unit: '' },
      { key: 'roughness', label: '微观粗糙', description: '表面的微观漫反射程度', min: 0, max: 1, step: 0.01, unit: '' },
    ] as ParameterConfig[]
  }
];

const NumberInput = ({ 
  value, 
  min, 
  max, 
  step, 
  unit, 
  onChange 
}: { 
  value: number, 
  min: number, 
  max: number, 
  step: number, 
  unit: string,
  onChange: (val: number) => void 
}) => {
  const [inputValue, setInputValue] = React.useState(value.toString());

  React.useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleBlur = () => {
    let num = parseFloat(inputValue);
    if (isNaN(num)) num = value;
    num = Math.max(min, Math.min(max, num));
    onChange(num);
    setInputValue(num.toString());
  };

  const adjust = (delta: number) => {
    const newValue = Math.max(min, Math.min(max, value + delta));
    onChange(newValue);
  };

  return (
    <div className="flex items-center group">
      <div className="relative flex items-center h-8 bg-slate-50 border border-slate-200 rounded-lg overflow-hidden focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-100 transition-all">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onBlur={handleBlur}
          className="w-14 bg-transparent px-3 text-[11px] font-mono font-bold text-indigo-600 outline-none text-right"
        />
        {unit && (
          <span className="pr-2 text-[9px] text-slate-400 font-mono font-bold select-none">{unit}</span>
        )}
        <div className="flex flex-col border-l border-slate-200">
          <button 
            onClick={() => adjust(step)}
            className="flex-1 px-1 hover:bg-slate-200 transition-colors border-b border-slate-200 text-slate-500"
          >
            <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M7 14l5-5 5 5H7z"/></svg>
          </button>
          <button 
            onClick={() => adjust(-step)}
            className="flex-1 px-1 hover:bg-slate-200 transition-colors text-slate-500"
          >
            <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current"><path d="M7 10l5 5 5-5H7z"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export const ParameterSliders: React.FC = () => {
  const { parameters, setParameters } = useTableStore();

  const handleChange = React.useCallback((key: keyof TableParameters, value: number) => {
    setParameters({ [key]: value });
  }, [setParameters]);

  const hexColor = React.useMemo(() => {
    const hex = hslToHex(parameters.colorHue, 70, 50);
    return `#${hex.toString(16).padStart(6, '0')}`;
  }, [parameters.colorHue]);

  return (
    <div className="flex flex-col h-full bg-white text-slate-600 rounded-2xl overflow-hidden border border-slate-200">
      <ScrollArea className="flex-1 min-h-0 bg-slate-50/30">
        <div className="p-4 space-y-4">
          {sections.map((section) => (
            <div key={section.title} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 bg-indigo-50 rounded flex items-center justify-center">
                  {section.icon}
                </div>
                <h3 className="text-xs font-bold text-slate-800 tracking-wide uppercase">{section.title}</h3>
              </div>
              
              <div className="space-y-5">
                {section.params.map((config) => (
                  <div key={config.key} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor={config.key} className="text-[11px] font-bold text-slate-700">
                        {config.label}
                      </Label>
                      <NumberInput 
                        value={parameters[config.key]} 
                        min={config.min} 
                        max={config.max} 
                        step={config.step} 
                        unit={config.unit}
                        onChange={(val) => handleChange(config.key, val)}
                      />
                    </div>
                    
                    <div className="relative pt-1">
                      {config.key === 'colorHue' ? (
                        <div className="relative h-1.5 w-full rounded-full mb-4" style={{
                          background: 'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)'
                        }}>
                          <Slider
                            id={config.key}
                            min={config.min}
                            max={config.max}
                            step={config.step}
                            value={[parameters[config.key] ?? 0]}
                            onValueChange={(val) => handleChange(config.key, val[0])}
                            className="absolute -top-1.5 w-full opacity-0 hover:opacity-100 transition-opacity"
                          />
                        </div>
                      ) : (
                        <Slider
                          id={config.key}
                          min={config.min}
                          max={config.max}
                          step={config.step}
                          value={[parameters[config.key] ?? 0]}
                          onValueChange={(val) => handleChange(config.key, val[0])}
                          className="py-1"
                        />
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed italic">
                      {config.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Real-time Data Grid */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Database size={14} className="text-indigo-400" />
              <h3 className="text-xs font-bold text-slate-800 tracking-wide uppercase">实时参数</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(parameters).map(([key, value]) => {
                if (typeof value !== 'number') return null;
                const config = sections.flatMap(s => s.params).find(p => p.key === key);
                if (!config) return null;
                return (
                  <div key={key} className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col items-center justify-center gap-0.5">
                    <span className="text-[9px] font-bold text-slate-400 text-center uppercase">{config.label}</span>
                    <span className="text-[11px] font-bold text-indigo-600 font-mono">
                      {value}{config.unit}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Material Preview */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Eye size={14} className="text-indigo-400" />
              <h3 className="text-xs font-bold text-slate-800 tracking-wide uppercase">材质外观</h3>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
              <div 
                className="w-12 h-12 rounded-xl shadow-md border border-white relative overflow-hidden shrink-0"
                style={{ 
                  backgroundColor: hexColor,
                  boxShadow: `0 4px 12px ${hexColor}33, inset 0 0 15px rgba(255,255,255,${(100 - parameters.roughness) / 200})`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent opacity-50" />
              </div>
              <div className="space-y-0.5">
                <div className="text-[10px] font-bold text-slate-700">
                  色调 <span className="text-indigo-600">{parameters.colorHue}°</span> · 
                  金属感 <span className="text-indigo-600">{Math.round(parameters.metalness * 100)}%</span>
                </div>
                <div className="text-[10px] text-slate-400 font-medium">
                  表面粗糙度 {Math.round(parameters.roughness * 100)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};
