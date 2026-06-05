import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
  type ChartOptions,
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import { useRef } from 'react';
import { Line } from 'react-chartjs-2';
import zoomPlugin from 'chartjs-plugin-zoom';
import type { DeviceData } from '../types';

type ChartData = {
    datasets: {
        label: string;
        data: {
            x: number;
            y: number;
        }[];
    }[];
}

const options: ChartOptions<'line'> = {
  responsive: true,

  plugins: {
    legend: {
      position: 'top',
    },

    zoom: {
      pan: {
        enabled: true,
        mode: 'x',
      },

      zoom: {
        wheel: {
          enabled: true,
        },

        drag: {
          enabled: true,
        },

        pinch: {
          enabled: true,
        },

        mode: 'x',
      },
    },
  },

  scales: {
    x: {
      type: 'time',

      time: {
        unit: 'minute',
        displayFormats: {
          minute: 'HH:mm',
        },
      },
    },
  },
};

ChartJS.register(
    TimeScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    zoomPlugin,
);

const Chart = ({ chartData, firstData }: { chartData: ChartData; firstData: DeviceData | null }) => {
    const chartRef = useRef<ChartJS<'line'>>(null);

    const chartDate =
      firstData
          ? new Date(firstData.receivedAt).toLocaleDateString()
          : '';

    return (
        <div className="chart-container">
            <h2>
                {chartDate}
            </h2>
            <button
                className="reset-button"
                onClick={() => {
                    chartRef.current?.resetZoom();
                }}
                >
                Reset Zoom
            </button>
            <div>
                <Line
                    ref={chartRef}
                    data={chartData}
                    options={options}
                />
            </div>
        </div>
    );
}

export default Chart;