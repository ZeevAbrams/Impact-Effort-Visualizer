import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  type ChartOptions,
  type Plugin,
} from 'chart.js';
import { Scatter } from 'react-chartjs-2';
import dragDataPlugin from 'chartjs-plugin-dragdata';
import type { Concept } from '../types';
import { clamp, getConceptColor, hexToRgb } from '../utils';
import './ImpactEffortChart.css';

// Register Chart.js components
ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend, dragDataPlugin);

interface ImpactEffortChartProps {
  concepts: Concept[];
  onPointChange: (id: number, effort: number, impact: number) => void;
}

// Custom plugin to draw quadrant backgrounds
const quadrantPlugin: Plugin<'scatter'> = {
  id: 'quadrantBackground',
  beforeDraw: (chart) => {
    const { ctx, chartArea, scales } = chart;
    if (!chartArea || !scales.x || !scales.y) return;

    const { left, right, top, bottom } = chartArea;
    const xMid = scales.x.getPixelForValue(5.5);
    const yMid = scales.y.getPixelForValue(5.5);

    ctx.save();

    // Bottom-left: Fill In (Yellow)
    ctx.fillStyle = 'rgba(255, 235, 59, 0.2)';
    ctx.fillRect(left, yMid, xMid - left, bottom - yMid);

    // Bottom-right: Money Pit (Light Red/Pink)
    ctx.fillStyle = 'rgba(244, 143, 177, 0.2)';
    ctx.fillRect(xMid, yMid, right - xMid, bottom - yMid);

    // Top-left: Quick Wins (Light Green)
    ctx.fillStyle = 'rgba(129, 199, 132, 0.3)';
    ctx.fillRect(left, top, xMid - left, yMid - top);

    // Top-right: Major Projects (Light Blue)
    ctx.fillStyle = 'rgba(144, 202, 249, 0.2)';
    ctx.fillRect(xMid, top, right - xMid, yMid - top);

    ctx.restore();
  },
};

function ImpactEffortChart({ concepts, onPointChange }: ImpactEffortChartProps) {
  const chartRef = useRef<ChartJS<'scatter'>>(null);

  // Filter concepts that have both impact and effort values
  const validConcepts = concepts.filter(
    (c) => c.impact !== null && c.effort !== null
  );

  const data = {
    datasets: [
      {
        label: 'Concepts',
        data: validConcepts.map((c) => ({
          x: c.effort!,
          y: c.impact!,
          id: c.id,
        })),
        backgroundColor: validConcepts.map((c) => {
          const color = getConceptColor(c.id);
          const rgb = hexToRgb(color);
          return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.8)`;
        }),
        borderColor: validConcepts.map((c) => getConceptColor(c.id)),
        borderWidth: 2,
        pointRadius: 7,
        pointHoverRadius: 9,
      },
    ],
  };

  const options: ChartOptions<'scatter'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        type: 'linear',
        min: 0,
        max: 11,
        ticks: {
          stepSize: 1,
          callback: (value) => (value === 0 || value === 11 ? '' : value),
        },
        title: {
          display: true,
          text: 'Effort',
          font: { size: 14, weight: 'bold' },
        },
        grid: {
          color: (context) => {
            if (context.tick.value === 5.5) {
              return 'rgba(0, 0, 0, 0.3)';
            }
            return 'rgba(0, 0, 0, 0.1)';
          },
          lineWidth: (context) => {
            if (context.tick.value === 5.5) {
              return 2;
            }
            return 1;
          },
        },
      },
      y: {
        type: 'linear',
        min: 0,
        max: 11,
        ticks: {
          stepSize: 1,
          callback: (value) => (value === 0 || value === 11 ? '' : value),
        },
        title: {
          display: true,
          text: 'Impact',
          font: { size: 14, weight: 'bold' },
        },
        grid: {
          color: (context) => {
            if (context.tick.value === 5.5) {
              return 'rgba(0, 0, 0, 0.3)';
            }
            return 'rgba(0, 0, 0, 0.1)';
          },
          lineWidth: (context) => {
            if (context.tick.value === 5.5) {
              return 2;
            }
            return 1;
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const dataPoint = context.raw as { x: number; y: number; id: number };
            const concept = concepts.find((c) => c.id === dataPoint.id);
            return [
              `#${dataPoint.id}${concept?.name ? ': ' + concept.name : ''}`,
              `Effort: ${dataPoint.x}, Impact: ${dataPoint.y}`,
            ];
          },
        },
      },
      dragData: {
        round: 0,
        showTooltip: true,
        dragX: true,
        dragY: true,
        onDragStart: () => {
          if (chartRef.current) {
            chartRef.current.options.plugins!.tooltip!.enabled = false;
            chartRef.current.update('none');
          }
        },
        onDrag: () => {
          if (chartRef.current) {
            chartRef.current.update('none');
          }
        },
        onDragEnd: (_e: any, _datasetIndex: any, index: any, value: any) => {
          if (chartRef.current) {
            chartRef.current.options.plugins!.tooltip!.enabled = true;
            chartRef.current.update('none');
          }

          const dataPoint = validConcepts[index];
          if (dataPoint && value && typeof value.x === 'number' && typeof value.y === 'number') {
            const clampedEffort = clamp(Math.round(value.x), 1, 10);
            const clampedImpact = clamp(Math.round(value.y), 1, 10);
            onPointChange(dataPoint.id, clampedEffort, clampedImpact);
          }
        },
      } as any,
    },
  };

  // Custom plugin to draw labels next to points
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    const labelPlugin: Plugin<'scatter'> = {
      id: 'pointLabels',
      afterDatasetsDraw: (chart) => {
        const { ctx, data } = chart;
        
        data.datasets.forEach((dataset, datasetIndex) => {
          const meta = chart.getDatasetMeta(datasetIndex);
          
          meta.data.forEach((element, index) => {
            const dataPoint = dataset.data[index] as { x: number; y: number; id: number };
            const position = element.tooltipPosition(true);
            const x = position.x ?? 0;
            const y = position.y ?? 0;
            
            ctx.save();
            ctx.font = 'bold 10px Arial';
            ctx.fillStyle = '#333';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // Draw white background for better readability
            const text = `${dataPoint.id}`;
            const textWidth = ctx.measureText(text).width;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.fillRect(x + 10 - 2, y - 6, textWidth + 4, 12);
            
            // Draw the label
            ctx.fillStyle = '#333';
            ctx.fillText(text, x + 10 + textWidth / 2, y);
            ctx.restore();
          });
        });
      },
    };

    ChartJS.register(labelPlugin);

    return () => {
      ChartJS.unregister(labelPlugin);
    };
  }, [validConcepts]);

  return (
    <div className="chart-container">
      <h2>Impact vs Effort Matrix</h2>
      <div className="chart-wrapper">
        <Scatter ref={chartRef as any} data={data} options={options} plugins={[quadrantPlugin]} />
      </div>
      <div className="legend">
        <div className="legend-item">
          <span className="legend-color quick-wins"></span>
          <span>Quick Wins</span>
        </div>
        <div className="legend-item">
          <span className="legend-color major-projects"></span>
          <span>Major Projects</span>
        </div>
        <div className="legend-item">
          <span className="legend-color fill-in"></span>
          <span>Fill In Tasks</span>
        </div>
        <div className="legend-item">
          <span className="legend-color money-pit"></span>
          <span>Money Pit</span>
        </div>
      </div>
    </div>
  );
}

export default ImpactEffortChart;

