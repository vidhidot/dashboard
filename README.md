# Real-Time High-Performance Dashboard

A modern, real-time dashboard built with Next.js 14 App Router, TypeScript, and custom Canvas-based charts. This project demonstrates high-performance rendering of 10,000+ data points at 60 FPS using Web Workers, React Context, and optimized Canvas rendering.

## 🚀 Features

- **Next.js 14 App Router** - Modern React framework with server and client components
- **TypeScript** - Full type safety throughout the application
- **Custom Canvas Charts** - No external chart libraries (Recharts, Chart.js, D3)
  - Line Chart with area fill
  - Bar Chart
  - Scatter Plot
  - Heatmap
- **Web Workers** - Background data generation and aggregation
- **React Context** - State management (replaces Zustand)
- **Performance Monitor** - Real-time FPS and memory tracking
- **Virtualized Data Table** - Smooth scrolling for 10,000+ rows
- **Real-time Data Streaming** - SSE endpoint for server-pushed data
- **60 FPS Rendering** - Optimized for smooth performance
- **Dark Theme** - Modern, minimal UI design

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dashboard_from_lovableai
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── data/
│   │       └── route.ts          # SSE streaming endpoint
│   ├── dashboard/
│   │   └── page.tsx              # Dashboard page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page (redirects to dashboard)
├── components/
│   ├── charts/
│   │   ├── LineChart.tsx         # Canvas-based line chart
│   │   ├── BarChart.tsx          # Canvas-based bar chart
│   │   ├── ScatterPlot.tsx       # Canvas-based scatter plot
│   │   └── Heatmap.tsx           # Canvas-based heatmap
│   ├── dashboard/
│   │   └── LivePanel.client.tsx  # Main dashboard component
│   ├── providers/
│   │   ├── DataProvider.tsx       # React Context for state management
│   │   └── ThemeProvider.tsx     # Theme provider
│   └── ui/
│       ├── DataTable.tsx         # Virtualized data table
│       ├── PerformanceMonitor.tsx # FPS and memory monitor
│       ├── KPICard.tsx           # KPI display card
│       └── ...                   # Other UI components
├── lib/
│   ├── canvasUtils.ts            # Canvas rendering utilities
│   ├── dataGenerator.ts          # Data generation helpers
│   └── performanceUtils.ts      # Performance monitoring utilities
├── workers/
│   └── dataWorker.ts             # Web Worker for data generation
└── public/                       # Static assets
```

## 🏗️ Architecture

### App Router

The project uses Next.js 14 App Router with:
- **Server Components** - Default for better performance
- **Client Components** - Marked with `'use client'` for interactivity
- **API Routes** - Server-side endpoints for data streaming

### State Management

Replaced Zustand with React Context (`DataProvider`):
- Centralized state management
- Web Worker integration
- Real-time data updates
- Memory-efficient data storage (max 20,000 points)

### Web Workers

Background data generation:
- Generates data batches every 100ms
- Supports pause/resume functionality
- Uses Transferable objects for performance
- Prevents main thread blocking

### Canvas Rendering

Custom chart implementation:
- High DPI support
- RequestAnimationFrame for smooth rendering
- Data downsampling for performance
- Zoom and pan capabilities (extensible)

### Performance Optimizations

1. **Virtual Scrolling** - Only renders visible rows in the data table
2. **Data Downsampling** - Reduces points for large datasets
3. **RequestAnimationFrame** - Smooth 60 FPS rendering
4. **Memory Management** - Limits data points to prevent leaks
5. **Canvas Optimization** - Efficient rendering with proper scaling

## 🎨 Usage

### Starting the Worker

The dashboard includes a Performance Monitor with controls to:
- **Start** - Begin data generation
- **Pause** - Temporarily stop data generation
- **Resume** - Continue data generation
- **Stop** - Stop and clear all data

### Viewing Charts

The dashboard displays 4 charts in a 2x2 grid:
1. **Real-Time Line Chart** - Shows live data stream
2. **Bar Chart** - Weekly data visualization
3. **Scatter Plot** - Data point distribution
4. **Heatmap** - Time-based activity heatmap

### Performance Monitoring

The Performance Monitor displays:
- **FPS** - Current frames per second
- **Memory** - Heap memory usage in MB
- **Data Points** - Number of points currently loaded
- **Worker Status** - Active/Paused/Stopped

## 🔧 Configuration

### Web Worker Settings

Modify the worker configuration in `components/providers/DataProvider.tsx`:

```typescript
const config = {
  interval: 100,      // Data generation interval (ms)
  batchSize: 10,      // Points per batch
  baseValue: 1000,     // Base value for data generation
  variance: 200,       // Value variance
};
```

### Data Limits

Adjust the maximum data points in `components/providers/DataProvider.tsx`:

```typescript
const MAX_DATA_POINTS = 20000; // Maximum points to store
```

## 📊 Performance

See [PERFORMANCE.md](./PERFORMANCE.md) for detailed performance metrics, profiling notes, and optimization techniques.

## 🧪 Development

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Linting

```bash
npm run lint
```

## 🚫 Removed Dependencies

The following have been removed/replaced:
- ❌ **Vite** - Replaced with Next.js
- ❌ **Recharts** - Replaced with custom Canvas charts
- ❌ **Zustand** - Replaced with React Context
- ❌ **React Router** - Replaced with Next.js App Router

## 📝 License

This project is for educational/demonstration purposes.

## 🤝 Contributing

This is a refactored project following specific assignment requirements. All features have been implemented according to the specifications.
